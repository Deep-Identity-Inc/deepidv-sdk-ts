/**
 * Crypto screening service module.
 *
 * Provides synchronous crypto wallet screening. All inputs are validated with
 * Zod before any network call. HTTP orchestration (auth, error mapping) is
 * delegated to `HttpClient`.
 *
 * @module crypto
 */

import type { HttpClient } from '@deepidv/core';
import { DeepIDVError, mapZodError } from '@deepidv/core';
import {
  CRYPTO_ERROR_CODES,
  CryptoScreenResultSchema,
  CryptoScreenWalletInputSchema,
  type CryptoErrorCode,
  type CryptoScreenResult,
  type CryptoScreenWalletInput,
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
 * const result = await client.cryptoScreening.screenWallet({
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
   * This call is **never retried**, whatever the client's `maxRetries` is: not
   * on a 5xx, a 429, a timeout or a network failure. The API records an audit
   * event and charges for each call and has no idempotency key, so an
   * automatic retry could record and charge twice. After a timeout or a
   * network failure the outcome is unknown.
   *
   * The gateway reports every 5xx as a 500, so a temporarily unavailable
   * screen is a `DeepIDVError` with status 500, not a
   * `ServiceUnavailableError`. Check
   * `getCryptoErrorCode(err) === 'SCREENING_UNAVAILABLE'`: that failure means
   * the request can safely be sent again. A 500 without that code means the
   * outcome is unknown, because the API may have recorded the screen without
   * returning a verdict. Do not resend it automatically.
   *
   * @throws {ValidationError} If input fails schema validation, or the API rejects it (400).
   * @throws {AuthenticationError} If the API key is invalid (401).
   * @throws {InsufficientFundsError} If the funds/subscription gate fails (402).
   * @throws {NotFoundError} If the organization is not found, or the endpoint is not enabled (404).
   * @throws {RateLimitError} If the rate limit is exceeded (429).
   * @throws {TimeoutError} If the request times out. The outcome is unknown.
   * @throws {NetworkError} On a network failure. The outcome is unknown.
   * @throws {DeepIDVError} With status 500 for a server failure, including
   *   `SCREENING_UNAVAILABLE`; or with code `invalid_response` if a successful
   *   response is not the expected shape (the raw body is on
   *   `err.response.body`).
   */
  async screenWallet(input: CryptoScreenWalletInput): Promise<CryptoScreenResult> {
    const parsed = CryptoScreenWalletInputSchema.safeParse(input);
    if (!parsed.success) {
      throw mapZodError(parsed.error);
    }
    const raw = await this.client.post<unknown>('/v1/crypto/screen', parsed.data, {
      maxRetries: 0,
    });
    const result = CryptoScreenResultSchema.safeParse(raw);
    if (!result.success) {
      // The call was made and billed, so keep the body for diagnosis.
      // HttpClient returns only the parsed body: the status is the 200 the
      // endpoint answers with, and the headers are not available here.
      throw new DeepIDVError('The screening response was not the expected shape.', {
        code: 'invalid_response',
        response: { status: 200, headers: {}, body: raw },
        cause: result.error,
      });
    }
    return result.data;
  }
}

// ---------------------------------------------------------------------------
// Error code helper
// ---------------------------------------------------------------------------

/**
 * Reads the screening endpoint's error code from a failed call.
 *
 * The thrown error classes follow the HTTP status, and the gateway reports
 * every 5xx as a 500 and any unlisted 4xx as a 400. This looks at the
 * response body the API sent, because the code is the reliable way to tell
 * failures apart.
 *
 * @param error - Anything caught from `cryptoScreening.screenWallet()`.
 * @returns The API's error code, or `undefined` when the error carries none
 *   of the known codes.
 *
 * @example
 * ```typescript
 * try {
 *   await client.cryptoScreening.screenWallet({ wallet_address, chain });
 * } catch (err) {
 *   if (getCryptoErrorCode(err) === 'SCREENING_UNAVAILABLE') {
 *     // safe to send the same request again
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
