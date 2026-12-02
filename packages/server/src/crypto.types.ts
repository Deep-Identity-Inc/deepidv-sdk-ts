/**
 * Zod schemas and inferred TypeScript types for the crypto screening module.
 *
 * Field names are the API's own (snake_case): the SDK sends and returns them
 * unchanged and does not convert casing.
 *
 * Response parsing is deliberately tolerant. A screen is billed, so an
 * unrecognised value in a successful response must not turn it into an
 * exception. The values callers branch on (`category`, `action`) are strict
 * enums. Descriptive or open-ended values (chain, asset, signal type and
 * severity, proximity status and coverage) are plain strings, with the values
 * known today listed in each field's JSDoc.
 *
 * @module crypto.types
 */

import { z } from 'zod';

// ---------------------------------------------------------------------------
// Chains
// ---------------------------------------------------------------------------

/**
 * Chains the screening endpoint accepts.
 *
 * Mirrors `CHAIN_IDS` in `@deep-identity-inc/deepidv-shared-deps`
 * (`crypto/chains`). It is copied by hand because this package depends on zod
 * only, so add a chain here when the API adds one.
 */
export const CRYPTO_CHAIN_IDS = [
  'bitcoin',
  'ethereum',
  'tron',
  'solana',
  'bsc',
  'arbitrum',
  'base',
  'polygon',
  'litecoin',
  'ripple',
  'monero',
  'zcash',
  'dash',
] as const;

/** Schema for a chain the screening endpoint accepts. */
export const CryptoChainSchema = z.enum(CRYPTO_CHAIN_IDS);

/** A chain the screening endpoint accepts. */
export type CryptoChain = z.infer<typeof CryptoChainSchema>;

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------

/**
 * Input schema for `crypto.screenWallet()`.
 *
 * The API validates the address syntax against `chain`; the SDK only checks
 * that it is present and a sensible length.
 */
export const CryptoScreenWalletInputSchema = z.object({
  /** Wallet address to screen (1-128 characters after trimming). */
  wallet_address: z.string().trim().min(1).max(128),
  /** Blockchain the address belongs to. */
  chain: CryptoChainSchema,
  /**
   * Optional workflow in your organization with a crypto wallet screening
   * step. Its settings decide the result. Omit it to screen under the
   * platform defaults.
   */
  workflow_id: z.guid().optional(),
});

/** Input for `crypto.screenWallet()`. */
export type CryptoScreenWalletInput = z.input<typeof CryptoScreenWalletInputSchema>;

// ---------------------------------------------------------------------------
// Result
// ---------------------------------------------------------------------------

/**
 * One signal that contributed to the score.
 *
 * `type` today is one of `sanctions_direct`, `sanctions_proximity`,
 * `mixer_direct`, `mixer_proximity`, `privacy_coin`. `severity` today is one
 * of `low`, `medium`, `high`, `critical`.
 */
export const CryptoSignalSchema = z.object({
  type: z.string(),
  severity: z.string(),
  /** Points this signal added before the signals were combined (0 to 100). */
  score_contribution: z.number(),
  /** The watchlist or mixer address that matched. Absent on privacy-coin signals. */
  matched_address: z.string().optional(),
  /** Proximity signals only: transfers between the wallet and the match. */
  hop_distance: z.number().optional(),
  list: z.string(),
  list_version: z.string(),
  source: z.string(),
});

/** The strongest contribution in each category, 0 when nothing matched. */
export const CryptoExposureSchema = z.object({
  sanctions_direct: z.number(),
  sanctions_proximity: z.number(),
  mixer: z.number(),
  privacy_coin: z.number(),
});

/**
 * Proximity search outcome.
 *
 * `status` today is `completed` or `unavailable`. `graph_coverage` today is
 * `none`, `partial` or `indexed`; `none` means no transfers are indexed for
 * the wallet yet, so an empty result is not evidence of safety. `match_type`
 * today is `sanctioned` or `mixer`.
 */
export const CryptoProximitySchema = z.object({
  status: z.string(),
  /** True when the search stopped early, so the result is a lower bound. */
  truncated: z.boolean(),
  graph_coverage: z.string(),
  hop_matches: z.array(
    z.object({
      address: z.string(),
      hop_distance: z.number(),
      match_type: z.string(),
    }),
  ),
});

/**
 * Result schema for `crypto.screenWallet()`.
 *
 * `category` and `action` are closed sets that callers branch on, so they are
 * strict. `action` is `block` only when `sanctioned` is true.
 */
export const CryptoScreenResultSchema = z.object({
  /** The normalised address that was screened. */
  address: z.string(),
  chain: z.string(),
  asset: z.string().nullable(),
  /** 0 to 100. */
  risk_score: z.number(),
  category: z.enum(['ALLOW', 'REVIEW', 'FLAG', 'BLOCK']),
  action: z.enum(['allow', 'flag', 'step-up', 'block']),
  /** True only when the address itself is on a sanctions list. */
  sanctioned: z.boolean(),
  /** 0 to 1. Lowered when proximity data was unavailable or incomplete. */
  confidence: z.number(),
  signals: z.array(CryptoSignalSchema),
  exposure: CryptoExposureSchema,
  explanation: z.string(),
  proximity: CryptoProximitySchema.optional(),
  mixer_exposure: z
    .object({
      matched: z.boolean(),
      list_version: z.string(),
      explanation: z.string(),
    })
    .optional(),
  privacy_coin_exposure: z
    .object({
      matched: z.boolean(),
      chain: z.string().optional(),
      explanation: z.string(),
    })
    .optional(),
  /** Watchlist version matched against. */
  list_version: z.string(),
  /** Hash of the policy the result was scored under. */
  policy_version: z.string(),
  /** ISO 8601 timestamp. */
  screened_at: z.string(),
});

/** Result of `crypto.screenWallet()`. */
export type CryptoScreenResult = z.infer<typeof CryptoScreenResultSchema>;
/** One signal that contributed to a crypto screen's score. */
export type CryptoSignal = z.infer<typeof CryptoSignalSchema>;

// ---------------------------------------------------------------------------
// Error codes
// ---------------------------------------------------------------------------

/**
 * Error codes the screening endpoint puts in the response body. The gateway
 * can collapse the status of a 4xx to 400, so the code is the reliable way to
 * tell failures apart. Read it with `getCryptoErrorCode()`.
 */
export const CRYPTO_ERROR_CODES = [
  'INVALID_ADDRESS',
  'WORKFLOW_NOT_FOUND',
  'WORKFLOW_STEP_MISSING',
  'WORKFLOW_STEP_AMBIGUOUS',
  'CHAIN_NOT_ENABLED',
  'INSUFFICIENT_FUNDS',
  'ORGANIZATION_NOT_FOUND',
  'SCREENING_UNAVAILABLE',
] as const;

/** An error code the screening endpoint can return. */
export type CryptoErrorCode = (typeof CRYPTO_ERROR_CODES)[number];
