import type { StepDefinition, WorkflowStep, WorkflowValue } from '../types.js';
import { DEFAULT_STEPS } from '../data/defaults.js';
import { createStepInstance } from '../utils/helpers.js';
import { getCodecByApiId, type StepWriter } from './codecs.js';
import type { ApiWorkflow } from './types.js';

// ----------------------------------------------------------------------

function createWriter(step: WorkflowStep): StepWriter {
  return {
    set(groupId, propId, value) {
      const groups = step.propertyGroups ?? [];
      const property =
        groups
          .find((group) => group.groupId === groupId)
          ?.properties.find((prop) => prop.id === propId) ??
        groups.flatMap((group) => group.properties).find((prop) => prop.id === propId);
      if (property) property.value = value;
    },
  };
}

/**
 * Converts a workflow from the deepidv API into the builder's value, ready to pass
 * as `value` or `defaultValue`.
 *
 * Accepts the `workflow` object from `GET /v1/workflows/{id}` or
 * `POST /v1/workflows`, and equally a `CreateWorkflowRequest`. Settings the
 * workflow does not specify keep the builder's defaults, which match the API's.
 * Steps the builder has no definition for are left out.
 *
 * @param workflow - The API workflow: `{ name, steps: [{ id, config }] }`.
 * @param steps - Step definitions to build from. Defaults to `DEFAULT_STEPS`; pass
 *   your own when you give the builder a custom `steps` prop.
 * @returns The builder's value.
 *
 * @example
 * ```tsx
 * const { workflow } = await fetch(`https://api.deepidv.com/v1/workflows/${id}`, {
 *   headers: { 'x-api-key': apiKey },
 * }).then((res) => res.json());
 *
 * <WorkflowBuilder defaultValue={fromWorkflow(workflow)} onSave={save} />;
 * ```
 */
export function fromWorkflow(
  workflow: ApiWorkflow,
  steps: StepDefinition[] = DEFAULT_STEPS,
): WorkflowValue {
  const result: WorkflowStep[] = [];

  workflow.steps.forEach((apiStep, index) => {
    const codec = getCodecByApiId(apiStep.id);
    const definition = codec && steps.find((step) => step.id === codec.builderId);
    if (!codec || !definition) return;

    const step = createStepInstance(definition, `${definition.id}-${String(index + 1)}`);
    if (apiStep.config) codec.fromConfig(apiStep.config, createWriter(step));
    result.push(step);
  });

  const failure = workflow.failure_settings;
  return {
    name: workflow.name,
    steps: result,
    ...(failure
      ? {
          failureSettings:
            typeof failure.max_attempts === 'number'
              ? { active: failure.active, maxAttempts: failure.max_attempts }
              : { active: failure.active },
        }
      : {}),
  };
}
