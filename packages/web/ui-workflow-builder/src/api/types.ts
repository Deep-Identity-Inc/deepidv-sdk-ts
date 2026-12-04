// Types for the deepidv Create Workflow API (`POST /v1/workflows`).
// Mirrors `CreateWorkflowRequest` in the deepidv OpenAPI specification.

/** Every step id the public Create Workflow API accepts. */
export const WORKFLOW_STEP_API_IDS = [
  'ID_VERIFICATION',
  'FACE_LIVENESS',
  'FACE_LIVENESS_CONSENT_SETTINGS',
  'AGE_ESTIMATION',
  'DEEPFAKE_DETECTION',
  'DEEP_AGE',
  'ADDRESS_VERIFICATION',
  'TITLE_SEARCH',
  'PEP_SANCTIONS',
  'ADVERSE_MEDIA',
  'IP_JURISDICTION',
  'VPN_DETECTION',
  'INJECTION_DETECTION',
  'ANTI_CHEAT',
  'CUSTOM_PROMPT',
  'CONSENT',
  'BANK_STATEMENT_UPLOAD',
  'AI_BANK_STATEMENT_ANALYSIS',
  'DOCUMENT_UPLOAD',
  'WHITE_LABEL',
  'PHONE_TRUST_CHECK',
  'CARRIER_AGE_GATE',
  'PHONE_OWNERSHIP_MATCH',
  'PHONE_VERIFICATION',
  'E_SIGNATURE',
] as const;

/** A step id accepted by `POST /v1/workflows`. */
export type WorkflowStepApiId = (typeof WORKFLOW_STEP_API_IDS)[number];

/** The most steps a workflow may contain. */
export const MAX_WORKFLOW_STEPS = 10;

/** The longest workflow name the API accepts. */
export const MAX_WORKFLOW_NAME_LENGTH = 255;

/** The highest retry cap (`failure_settings.max_attempts`) the API accepts. */
export const MAX_FAILURE_ATTEMPTS = 10;

/** A step's settings, keyed by the API's snake_case names. */
export type WorkflowStepConfig = Record<string, unknown>;

/** One step in a `POST /v1/workflows` body. */
export interface CreateWorkflowStep {
  id: WorkflowStepApiId;
  /** Omitted for steps that have no settings. */
  config?: WorkflowStepConfig;
}

/** The workflow's retry cap, as sent to `POST /v1/workflows`. */
export interface WorkflowFailureSettingsRequest {
  /** Whether the retry cap is enforced. When false, applicants can retry without limit. */
  active: boolean;
  /** Failed attempts allowed before the session fails (1-10). Required when `active` is true. */
  max_attempts?: number;
}

/** The body of `POST /v1/workflows`. */
export interface CreateWorkflowRequest {
  name: string;
  steps: CreateWorkflowStep[];
  /** Omitted to use the API's default: on, 3 attempts. */
  failure_settings?: WorkflowFailureSettingsRequest;
}

/**
 * The part of a workflow returned by the API that the builder reads. A
 * `GET /v1/workflows/{id}` response's `workflow` object satisfies it, as does a
 * `CreateWorkflowRequest`.
 */
export interface ApiWorkflow {
  name: string;
  steps: readonly { id: string; config?: WorkflowStepConfig | null }[];
  /** The stored retry cap. `null` on older workflows that have none. */
  failure_settings?: { active: boolean; max_attempts?: number | null } | null;
}

/** Why a workflow would be rejected by `POST /v1/workflows`. */
export type WorkflowIssueCode =
  | 'name_required'
  | 'name_too_long'
  | 'no_steps'
  | 'too_many_steps'
  | 'duplicate_step'
  | 'unsupported_step'
  | 'missing_prerequisite'
  | 'invalid_failure_settings'
  | 'invalid_config';

/** One reason a workflow would be rejected by `POST /v1/workflows`. */
export interface WorkflowIssue {
  code: WorkflowIssueCode;
  /** Human-readable explanation, suitable for showing to the person building the workflow. */
  message: string;
  /** Builder id of the step the issue belongs to, e.g. `id-verification`. */
  stepId?: string;
  /** `instanceId` of the step the issue belongs to. */
  instanceId?: string;
  /** API config key the issue belongs to, e.g. `challenge_word`. */
  path?: string;
}
