/**
 * Crypto screening service module.
 *
 * Provides synchronous crypto wallet screening. All inputs are validated with
 * Zod before any network call. HTTP orchestration (auth, retry, error
 * mapping) is delegated to `HttpClient`.
 *
 * @module crypto
 */

import { z } from 'zod';
import type { HttpClient } from '@deepidv/core';
import { DeepIDVError, mapZodError } from '@deepidv/core';
import {
  CRYPTO_ERROR_CODES,
  CryptoScreenResultSchema,
  CryptoScreenWalletInputSchema,
  type CryptoErrorCode,
  type CryptoScreenResult,
} from './crypto.types.js';

// ---------------------------------------------------------------------------
// CryptoScreening class
// ---------------------------------------------------------------------------

/**
 * Provides crypto wallet screening.
 *
 * Instantiated by the main SDK client and receives `HttpClient` via
 * constructor injection.
 *
 * @example
 * ```typescript
 * const client = new DeepIDV({ apiKey: 'your-key' });
 *
 * const result = await client.crypto.screenWallet({
 *   wallet_address: '0x000000000000000000000000000000000000dead',
 *   chain: 'ethereum',
 * });
 * if (result.action === 'block') {
 *   // the address itself is on a sanctions list
 * }
 * ```
 */
export class CryptoScreening {
  constructor(private readonly client: HttpClient) {}

  /**
   * Screen a wallet address (synchronous).
   *
   * Returns a graded verdict: a risk score and category, the policy action,
   * whether the address itself is sanctioned, the signals that contributed,
   * and an explanation. When `workflow_id` is given, the settings of that
   * workflow's crypto wallet screening step decide the result; otherwise the
   * platform defaults apply.
   *
   * This call is **not retried**. The API records an audit event and charges
   * for each call and has no idempotency key, so an automatic retry after a
   * server error could record and charge twice. A 503 with code
   * `SCREENING_UNAVAILABLE` means the request can safely be sent again.
   *
   * Use `getCryptoErrorCode()` to read the API's error code from a failure.
   *
   * @throws {ValidationError} If input fails schema validation, or the API rejects it (400).
   * @throws {AuthenticationError} If the API key is invalid (401).
   * @throws {InsufficientFundsError} If the funds/subscription gate fails (402).
   * @throws {NotFoundError} If the organization is not found, or the endpoint is not enabled (404).
   * @throws {RateLimitError} If the rate limit is exceeded (429).
   * @throws {ServiceUnavailableError} If screening is temporarily unavailable (503).
   * @throws {DeepIDVError} For other API errors.
   */
  async screenWallet(
    input: z.input<typeof CryptoScreenWalletInputSchema>,
  ): Promise<CryptoScreenResult> {
    const parsed = CryptoScreenWalletInputSchema.safeParse(input);
    if (!parsed.success) {
      throw mapZodError(parsed.error);
    }
    const raw = await this.client.post<Record<string, unknown>>('/v1/crypto/screen', parsed.data, {
      maxRetries: 0,
    });
    return CryptoScreenResultSchema.parse(raw);
  }
}

// ---------------------------------------------------------------------------
// Error code helper
// ---------------------------------------------------------------------------

/**
 * Reads the screening endpoint's error code from a failed call.
 *
 * The thrown error classes are unchanged. This looks at the response body the
 * API sent, because the gateway can collapse the status of a 4xx to 400 and
 * the code is the reliable discriminator.
 *
 * @param error - Anything caught from `crypto.screenWallet()`.
 * @returns The API's error code, or `undefined` when the error carries none
 *   of the known codes.
 *
 * @example
 * ```typescript
 * try {
 *   await client.crypto.screenWallet({ wallet_address, chain });
 * } catch (err) {
 *   if (getCryptoErrorCode(err) === 'CHAIN_NOT_ENABLED') {
 *     // the workflow does not screen this chain
 *   }
 * }
 * ```
 */
export function getCryptoErrorCode(error: unknown): CryptoErrorCode | undefined {
  if (!(error instanceof DeepIDVError)) return undefined;
  const body = error.response?.body;
  if (body === null || typeof body !== 'object') return undefined;
  const code = (body as Record<string, unknown>)['code'];
  if (typeof code !== 'string') return undefined;
  return (CRYPTO_ERROR_CODES as readonly string[]).includes(code)
    ? (code as CryptoErrorCode)
    : undefined;
}
