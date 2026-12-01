// @deepidv/ui-workflow-builder
// Visual workflow builder for DeepIDV identity verification pipelines.

// Main component
export { WorkflowBuilder } from './components/WorkflowBuilder.js';

// Sub-components (for custom layouts)
export { StepPalette } from './components/StepPalette.js';
export { StepSettingsPanel } from './components/StepSettingsPanel.js';

// Constants (small lookup maps — bundled inline)
export { COUPLED_STEPS, STEP_ICON_GRADIENTS, STEP_PREREQUISITES } from './data/constants.js';

// deepidv API contract: convert the builder's value to and from `POST /v1/workflows`
export { toCreateWorkflowRequest, validateWorkflow } from './api/toCreateWorkflowRequest.js';
export { fromWorkflow } from './api/fromWorkflow.js';
export {
  WORKFLOW_STEP_API_IDS,
  MAX_WORKFLOW_STEPS,
  MAX_WORKFLOW_NAME_LENGTH,
  MAX_FAILURE_ATTEMPTS,
} from './api/types.js';
export type {
  ApiWorkflow,
  CreateWorkflowRequest,
  CreateWorkflowStep,
  WorkflowIssue,
  WorkflowIssueCode,
  WorkflowFailureSettingsRequest,
  WorkflowStepApiId,
  WorkflowStepConfig,
} from './api/types.js';

// Default data (large — separate chunk, lazy-loaded internally)
export { DEFAULT_STEPS, DEFAULT_TEMPLATES } from './data/defaults.js';

// Utilities
export {
  getStepGradient,
  getStepIcon,
  getStepDescription,
  // Still exported for 0.2 consumers; deprecated in favour of toCreateWorkflowRequest.
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  serializeWorkflowForSave,
  buildWorkflowFromTemplate,
  createStepInstance,
} from './utils/helpers.js';

// Types
export type {
  StepDefinition,
  StepPricing,
  StepProperty,
  StepPropertyGroup,
  StepPropertyOption,
  StepPropertyOptionGroup,
  StepPropertyRequirement,
  DocumentUploadItem,
  DocumentExtraction,
  CountryAgeRule,
  AgeRestrictionCategory,
  AgeRestrictionCountry,
  SliderMark,
  TextListItem,
  WorkflowStep,
  WorkflowTemplate,
  WorkflowValue,
  WorkflowFailureSettings,
  WorkflowBuilderProps,
  WorkflowBuilderLabels,
  WorkflowBuilderTheme,
  RenderToolbarArgs,
} from './types.js';
