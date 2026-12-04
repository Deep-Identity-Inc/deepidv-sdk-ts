import type { WorkflowStep, WorkflowValue } from '../types.js';
import { STEP_PREREQUISITES } from '../data/constants.js';
import { getCodecByBuilderId, type StepCodec, type StepReader } from './codecs.js';
import {
  MAX_FAILURE_ATTEMPTS,
  MAX_WORKFLOW_NAME_LENGTH,
  MAX_WORKFLOW_STEPS,
  type CreateWorkflowRequest,
  type CreateWorkflowStep,
  type WorkflowIssue,
} from './types.js';

// ----------------------------------------------------------------------

/** Group id the 0.2 builder used for what is now the face-liveness consent step. */
const LEGACY_CONSENT_GROUP = 'consent-steps';

/**
 * Picks the codec for a builder step. A `consent` step saved by version 0.2 holds
 * face-liveness consent settings, so it converts as that step.
 */
function resolveCodec(step: WorkflowStep): StepCodec | undefined {
  if (
    step.id === 'consent' &&
    (step.propertyGroups ?? []).some((group) => group.groupId === LEGACY_CONSENT_GROUP)
  ) {
    return getCodecByBuilderId('face-liveness-consent-settings');
  }
  return getCodecByBuilderId(step.id);
}

/**
 * Reads settings by group and setting id. Falls back to the setting id alone, so
 * values saved before a group was renamed still convert.
 */
function createReader(step: WorkflowStep): StepReader {
  const exact = new Map<string, unknown>();
  const byProp = new Map<string, unknown>();
  for (const group of step.propertyGroups ?? []) {
    for (const prop of group.properties) {
      exact.set(`${group.groupId}/${prop.id}`, prop.value);
      if (!byProp.has(prop.id)) byProp.set(prop.id, prop.value);
    }
  }
  return {
    get(groupId, propId) {
      const key = `${groupId}/${propId}`;
      return exact.has(key) ? exact.get(key) : byProp.get(propId);
    },
  };
}

/** Turns a step id such as `bank-statement-upload` into "Bank Statement Upload". */
const titleCase = (stepId: string): string =>
  stepId
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

function convertStep(step: WorkflowStep, codec: StepCodec): CreateWorkflowStep {
  const config = codec.toConfig(createReader(step));
  return Object.keys(config).length > 0 ? { id: codec.apiId, config } : { id: codec.apiId };
}

// ----------------------------------------------------------------------

/**
 * Converts a builder workflow into the exact body for `POST /v1/workflows`.
 *
 * The result can be sent unchanged, either with `fetch` or through
 * `client.workflows.create()` in `@deepidv/server`. Call {@link validateWorkflow}
 * first when the workflow has not come from the builder's own Save action: this
 * function converts whatever it is given and does not check the API's rules.
 *
 * @param workflow - The builder's value, as passed to `onChange`.
 * @returns The request body: `{ name, steps: [{ id, config? }] }`.
 * @throws {Error} When a step is not one the Create Workflow API accepts.
 *
 * @example
 * ```ts
 * const body = toCreateWorkflowRequest(workflow);
 * await fetch('https://api.deepidv.com/v1/workflows', {
 *   method: 'POST',
 *   headers: { 'x-api-key': apiKey, 'content-type': 'application/json' },
 *   body: JSON.stringify(body),
 * });
 * ```
 */
export function toCreateWorkflowRequest(workflow: WorkflowValue): CreateWorkflowRequest {
  const failure = workflow.failureSettings;
  return {
    name: workflow.name.trim(),
    steps: workflow.steps.map((step) => {
      const codec = resolveCodec(step);
      if (!codec) {
        throw new Error(
          `Step "${step.id}" is not supported by the Create Workflow API. ` +
            'Run validateWorkflow() to list unsupported steps before converting.',
        );
      }
      return convertStep(step, codec);
    }),
    // Left out when unset, so the API applies its own default (on, 3 attempts).
    ...(failure
      ? {
          failure_settings:
            failure.active && failure.maxAttempts !== undefined
              ? { active: true, max_attempts: failure.maxAttempts }
              : { active: failure.active },
        }
      : {}),
  };
}

// ----------------------------------------------------------------------

/**
 * Lists every reason `POST /v1/workflows` would reject a builder workflow.
 *
 * Covers the workflow name, the retry limit, the number and uniqueness of steps,
 * steps the API does not accept, steps that must come after another step, and each
 * step's own settings rules.
 *
 * @param workflow - The builder's value, as passed to `onChange`.
 * @returns The issues found, in workflow order. Empty when the workflow is valid.
 *
 * @example
 * ```ts
 * const issues = validateWorkflow(workflow);
 * if (issues.length === 0) await save(toCreateWorkflowRequest(workflow));
 * ```
 */
export function validateWorkflow(workflow: WorkflowValue): WorkflowIssue[] {
  const issues: WorkflowIssue[] = [];
  const name = workflow.name.trim();

  if (name === '') {
    issues.push({ code: 'name_required', message: 'Give the workflow a name.' });
  } else if (name.length > MAX_WORKFLOW_NAME_LENGTH) {
    issues.push({
      code: 'name_too_long',
      message: `The workflow name can be at most ${String(MAX_WORKFLOW_NAME_LENGTH)} characters.`,
    });
  }

  if (workflow.steps.length === 0) {
    issues.push({ code: 'no_steps', message: 'Add at least one step.' });
  } else if (workflow.steps.length > MAX_WORKFLOW_STEPS) {
    issues.push({
      code: 'too_many_steps',
      message: `A workflow can have at most ${String(MAX_WORKFLOW_STEPS)} steps (this one has ${String(workflow.steps.length)}).`,
    });
  }

  const failure = workflow.failureSettings;
  if (failure?.active) {
    const attempts = failure.maxAttempts;
    if (
      attempts === undefined ||
      !Number.isInteger(attempts) ||
      attempts < 1 ||
      attempts > MAX_FAILURE_ATTEMPTS
    ) {
      issues.push({
        code: 'invalid_failure_settings',
        message: `The retry limit must be between 1 and ${String(MAX_FAILURE_ATTEMPTS)} attempts.`,
      });
    }
  }

  const resolved = workflow.steps.map((step) => ({ step, codec: resolveCodec(step) }));
  const seen = new Set<string>();

  resolved.forEach(({ step, codec }, index) => {
    const where = { stepId: step.id, instanceId: step.instanceId };

    if (!codec) {
      issues.push({
        ...where,
        code: 'unsupported_step',
        message: `"${step.label}" cannot be saved: the Create Workflow API does not accept this step.`,
      });
      return;
    }

    if (seen.has(codec.apiId)) {
      issues.push({
        ...where,
        code: 'duplicate_step',
        message: `"${step.label}" appears more than once. Each step can be used once per workflow.`,
      });
      return;
    }
    seen.add(codec.apiId);

    const prerequisiteId = STEP_PREREQUISITES[codec.builderId];
    if (prerequisiteId !== undefined) {
      const prerequisiteIndex = resolved.findIndex(
        (other) => other.codec?.builderId === prerequisiteId,
      );
      if (prerequisiteIndex < 0 || prerequisiteIndex > index) {
        const prerequisite = resolved[prerequisiteIndex]?.step.label ?? titleCase(prerequisiteId);
        issues.push({
          ...where,
          code: 'missing_prerequisite',
          message:
            prerequisiteIndex < 0
              ? `"${step.label}" needs a "${prerequisite}" step earlier in the workflow.`
              : `"${step.label}" must come after "${prerequisite}".`,
        });
      }
    }

    const config = convertStep(step, codec).config ?? {};
    for (const problem of codec.check?.(config) ?? []) {
      issues.push({
        ...where,
        code: 'invalid_config',
        path: problem.path,
        message: `${step.label}: ${problem.message}`,
      });
    }
  });

  return issues;
}
