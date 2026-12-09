/**
 * Tests for the CryptoScreening module.
 *
 * Uses msw + real HttpClient to intercept native fetch calls.
 * Covers screenWallet, the error-code helper, and the client wiring.
 */

import { describe, it, expect, expectTypeOf, vi } from 'vitest';
import { http, HttpResponse, delay } from 'msw';
import { server } from './setup.js';
import {
  resolveConfig,
  TypedEmitter,
  HttpClient,
  DeepIDVError,
  NetworkError,
  TimeoutError,
  ValidationError,
  InsufficientFundsError,
  NotFoundError,
  ServiceUnavailableError,
} from '@deepidv/core';
import { CryptoScreening, getCryptoErrorCode } from '../crypto.js';
import { DeepIDV } from '../deepidv.js';
import type { CryptoScreenResult } from '../crypto.types.js';

const BASE_URL = 'https://api.deepidv.com';
const SCREEN_URL = `${BASE_URL}/v1/crypto/screen`;
const ADDRESS = '0x000000000000000000000000000000000000dead';
const MATCHED = '0x000000000000000000000000000000000000beef';
const WORKFLOW_ID = '9063dbe0-0f1a-4537-b05a-8d4bf5fde98b';

/** Builds a CryptoScreening backed by a real HttpClient with the given retry setting. */
function makeCrypto(maxRetries: number, overrides?: Partial<Parameters<typeof resolveConfig>[0]>) {
  const config = resolveConfig({
    apiKey: 'sk_test_key_1234',
    baseUrl: BASE_URL,
    timeout: 5_000,
    maxRetries,
    initialRetryDelay: 0,
    ...overrides,
  });
  return new CryptoScreening(new HttpClient(config, new TypedEmitter()));
}

const VALID = { wallet_address: ADDRESS, chain: 'ethereum' } as const;

const SAMPLE_SIGNAL = {
  type: 'sanctions_proximity',
  severity: 'high',
  score_contribution: 62,
  matched_address: MATCHED,
  hop_distance: 1,
  list: 'OFAC SDN',
  list_version: '2026-11-01',
  source: 'OFAC_SDN',
};

const SAMPLE_RESULT: CryptoScreenResult = {
  address: ADDRESS,
  chain: 'ethereum',
  asset: 'ETH',
  risk_score: 62,
  category: 'REVIEW',
  action: 'step-up',
  sanctioned: false,
  confidence: 0.78,
  signals: [SAMPLE_SIGNAL],
  exposure: { sanctions_direct: 0, sanctions_proximity: 62, mixer: 0, privacy_coin: 0 },
  explanation: 'A sanctioned address is 1 hop from this address.',
  proximity: {
    status: 'completed',
    truncated: false,
    graph_coverage: 'indexed',
    hop_matches: [{ address: MATCHED, hop_distance: 1, match_type: 'sanctioned' }],
  },
  list_version: '2026-11-01',
  policy_version: 'policyhash',
  screened_at: '2026-12-02T10:00:00.000Z',
};

describe('CryptoScreening.screenWallet', () => {
  it('posts the snake_case body with the API key and returns the parsed result', async () => {
    let body: unknown;
    let apiKey: string | null = null;
    server.use(
      http.post(SCREEN_URL, async ({ request }) => {
        body = await request.json();
        apiKey = request.headers.get('x-api-key');
        return HttpResponse.json(SAMPLE_RESULT);
      }),
    );

    const result = await makeCrypto(0).screenWallet(VALID);

    expect(body).toEqual({ wallet_address: ADDRESS, chain: 'ethereum' });
    expect(apiKey).toBe('sk_test_key_1234');
    expect(result).toEqual(SAMPLE_RESULT);
  });

  it('trims the address and chain and sends workflow_id when given', async () => {
    let body: unknown;
    server.use(
      http.post(SCREEN_URL, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(SAMPLE_RESULT);
      }),
    );

    await makeCrypto(0).screenWallet({
      wallet_address: `  ${ADDRESS}  `,
      chain: ' ethereum ',
      workflow_id: WORKFLOW_ID,
    });

    expect(body).toEqual({ wallet_address: ADDRESS, chain: 'ethereum', workflow_id: WORKFLOW_ID });
  });

  it('sends a chain the SDK does not list as given, and returns the one the API reports', async () => {
    let body: unknown;
    server.use(
      http.post(SCREEN_URL, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json({ ...SAMPLE_RESULT, chain: 'newchain' });
      }),
    );

    const result = await makeCrypto(0).screenWallet({ wallet_address: ADDRESS, chain: 'newchain' });

    expect(body).toEqual({ wallet_address: ADDRESS, chain: 'newchain' });
    expect(result.chain).toBe('newchain');
  });

  it.each([
    ['an empty address', { wallet_address: '   ', chain: 'ethereum' }],
    ['an empty chain', { wallet_address: ADDRESS, chain: '' }],
    ['a blank chain', { wallet_address: ADDRESS, chain: '   ' }],
    [
      'a malformed workflow id',
      { wallet_address: ADDRESS, chain: 'ethereum', workflow_id: 'not-a-uuid' },
    ],
  ])('rejects %s before any request is made', async (_label, input) => {
    let calls = 0;
    server.use(
      http.post(SCREEN_URL, () => {
        calls++;
        return HttpResponse.json(SAMPLE_RESULT);
      }),
    );

    await expect(
      makeCrypto(0).screenWallet(
        input as unknown as Parameters<CryptoScreening['screenWallet']>[0],
      ),
    ).rejects.toBeInstanceOf(ValidationError);
    expect(calls).toBe(0);
  });

  it.each([
    'INVALID_ADDRESS',
    'CHAIN_NOT_ENABLED',
    'WORKFLOW_NOT_FOUND',
    'WORKFLOW_STEP_MISSING',
    'WORKFLOW_STEP_AMBIGUOUS',
  ])('surfaces %s from a 400 as a ValidationError', async (code) => {
    server.use(
      http.post(SCREEN_URL, () => HttpResponse.json({ error: 'rejected', code }, { status: 400 })),
    );

    const err = await makeCrypto(0)
      .screenWallet(VALID)
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(ValidationError);
    expect(getCryptoErrorCode(err)).toBe(code);
  });

  it('maps 402 to InsufficientFundsError with its code', async () => {
    server.use(
      http.post(SCREEN_URL, () =>
        HttpResponse.json(
          { error: 'Insufficient funds', code: 'INSUFFICIENT_FUNDS' },
          { status: 402 },
        ),
      ),
    );

    const err = await makeCrypto(0)
      .screenWallet(VALID)
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(InsufficientFundsError);
    expect(getCryptoErrorCode(err)).toBe('INSUFFICIENT_FUNDS');
  });

  it('tells an unknown organization apart from a stage where the endpoint is off', async () => {
    server.use(
      http.post(SCREEN_URL, () =>
        HttpResponse.json(
          { error: 'Organization not found.', code: 'ORGANIZATION_NOT_FOUND' },
          { status: 404 },
        ),
      ),
    );
    const orgErr = await makeCrypto(0)
      .screenWallet(VALID)
      .catch((e: unknown) => e);
    expect(orgErr).toBeInstanceOf(NotFoundError);
    expect(getCryptoErrorCode(orgErr)).toBe('ORGANIZATION_NOT_FOUND');

    server.use(
      http.post(SCREEN_URL, () => HttpResponse.json({ error: 'not_found' }, { status: 404 })),
    );
    const offErr = await makeCrypto(0)
      .screenWallet(VALID)
      .catch((e: unknown) => e);
    expect(offErr).toBeInstanceOf(NotFoundError);
    expect(getCryptoErrorCode(offErr)).toBeUndefined();
  });

  it('reports SCREENING_UNAVAILABLE as a 500 DeepIDVError and sends the request once', async () => {
    let calls = 0;
    server.use(
      http.post(SCREEN_URL, () => {
        calls++;
        return HttpResponse.json(
          { error: 'temporarily unavailable', code: 'SCREENING_UNAVAILABLE' },
          { status: 500 },
        );
      }),
    );

    const err = await makeCrypto(3)
      .screenWallet(VALID)
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(DeepIDVError);
    expect(err).not.toBeInstanceOf(ServiceUnavailableError);
    expect(err).toMatchObject({ status: 500 });
    expect(getCryptoErrorCode(err)).toBe('SCREENING_UNAVAILABLE');
    expect(calls).toBe(1);
  });

  it('does not retry a plain 500, and it carries no code', async () => {
    let calls = 0;
    server.use(
      http.post(SCREEN_URL, () => {
        calls++;
        return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 });
      }),
    );

    const err = await makeCrypto(3)
      .screenWallet(VALID)
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(DeepIDVError);
    expect(err).toMatchObject({ status: 500 });
    expect(getCryptoErrorCode(err)).toBeUndefined();
    expect(calls).toBe(1);
  });

  it('does not retry a network failure, even when the client allows retries', async () => {
    const failingFetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));

    const err = await makeCrypto(3, { fetch: failingFetch as typeof globalThis.fetch })
      .screenWallet(VALID)
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(NetworkError);
    expect(failingFetch).toHaveBeenCalledTimes(1);
  });

  it('does not retry a timeout, even when the client allows retries', async () => {
    let calls = 0;
    server.use(
      http.post(SCREEN_URL, async () => {
        calls++;
        await delay(500);
        return HttpResponse.json(SAMPLE_RESULT);
      }),
    );

    const err = await makeCrypto(3, { timeout: 50 })
      .screenWallet(VALID)
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(TimeoutError);
    expect(calls).toBe(1);
  });

  it('accepts values it does not know about in a successful response and drops unlisted fields', async () => {
    server.use(
      http.post(SCREEN_URL, () =>
        HttpResponse.json({
          ...SAMPLE_RESULT,
          chain: 'newchain',
          asset: 'NEWCOIN',
          signals: [{ ...SAMPLE_SIGNAL, type: 'future_signal', severity: 'extreme' }],
          extra_field: true,
        }),
      ),
    );

    const result = await makeCrypto(0).screenWallet(VALID);

    expect(result.chain).toBe('newchain');
    expect(result.asset).toBe('NEWCOIN');
    expect(result.signals[0]?.type).toBe('future_signal');
    expect(result).not.toHaveProperty('extra_field');
  });

  it.each([
    ['an action it does not know', { ...SAMPLE_RESULT, action: 'quarantine' }],
    ['a body that is not a result', { ok: true }],
  ])('throws invalid_response carrying the raw body for %s', async (_label, body) => {
    server.use(http.post(SCREEN_URL, () => HttpResponse.json(body)));

    const err = await makeCrypto(0)
      .screenWallet(VALID)
      .catch((e: unknown) => e);

    expect(err).toBeInstanceOf(DeepIDVError);
    expect(err).not.toBeInstanceOf(ValidationError);
    expect(err).toMatchObject({ code: 'invalid_response', response: { body } });
  });

  it('types the verdict as the closed sets callers branch on', () => {
    expectTypeOf<CryptoScreenResult['action']>().toEqualTypeOf<
      'allow' | 'flag' | 'step-up' | 'block'
    >();
    expectTypeOf<CryptoScreenResult['category']>().toEqualTypeOf<
      'ALLOW' | 'REVIEW' | 'FLAG' | 'BLOCK'
    >();
  });
});

describe('getCryptoErrorCode', () => {
  it('returns undefined when the error carries no known body code', () => {
    const withBody = (body: unknown) =>
      new DeepIDVError('x', { status: 400, response: { status: 400, headers: {}, body } });

    expect(getCryptoErrorCode(new Error('x'))).toBeUndefined();
    expect(getCryptoErrorCode(new DeepIDVError('x', { status: 400 }))).toBeUndefined();
    expect(getCryptoErrorCode(withBody('plain text'))).toBeUndefined();
    expect(getCryptoErrorCode(withBody(null))).toBeUndefined();
    expect(getCryptoErrorCode(withBody({ code: 'SOMETHING_ELSE' }))).toBeUndefined();
    expect(getCryptoErrorCode(withBody({ code: 42 }))).toBeUndefined();
  });
});

describe('DeepIDV client', () => {
  it('exposes the cryptoScreening namespace', () => {
    const client = new DeepIDV({ apiKey: 'sk-test' });
    expect(typeof client.cryptoScreening.screenWallet).toBe('function');
  });
});
