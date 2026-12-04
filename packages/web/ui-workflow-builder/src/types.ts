import type { ReactNode } from 'react';
import type { CreateWorkflowRequest, WorkflowIssue } from './api/types.js';

// ----------------------------------------------------------------------
// Step property types
// ----------------------------------------------------------------------

export interface StepPropertyOption {
  value: string;
  label: string;
}

export interface SliderMark {
  value: number;
  label: string;
}

export interface TextListItem {
  text: string;
}

/** A labelled group of options, used by `multi-toggle` settings with long lists. */
export interface StepPropertyOptionGroup {
  label: string;
  options: StepPropertyOption[];
}

/** One value to pull out of an uploaded document. */
export interface DocumentExtraction {
  /** Instruction describing the value to extract. */
  prompt: string;
  /** Name the extracted value is returned under. Letters, digits and underscores only. */
  parameter: string;
}

/** One document requested by a Document Upload step. */
export interface DocumentUploadItem {
  /** Description shown to the applicant. */
  text: string;
  /** Upload slot id sent to the API. Derived from the list position when omitted. */
  id?: string;
  /** Whether the applicant may skip this document. */
  optional?: boolean;
  /** Values to extract from the document once uploaded. */
  extractions?: DocumentExtraction[];
}

/** A category that a country age rule can apply to. */
export interface AgeRestrictionCategory {
  id: string;
  label: string;
}

/** Legal minimum ages for one country. `null` means the category is prohibited there. */
export interface AgeRestrictionCountry {
  country: string;
  ages: Record<string, number | null>;
}

/** One country's age rule, in the shape the API stores it. */
export interface CountryAgeRule {
  country: string;
  categories: { id: string; label: string; minimumAge: number }[];
}

export type StepPropertyRequirement =
  | { id: string; notEquals: string | number | boolean }
  | { id: string; equals: string | number | boolean };

export interface StepProperty {
  id: string;
  label: string;
  type:
    | 'boolean'
    | 'slider'
    | 'range'
    | 'select'
    | 'text'
    | 'text-list'
    | 'doc-upload'
    | 'hidden'
    | 'number'
    | 'multi-toggle'
    | 'country-age-rules';
  value: unknown;
  sublabel?: string;
  /**
   * Hides the setting unless another setting in the same group allows it. A string
   * names a toggle that must be on; `{ id, notEquals }` hides it while that setting
   * equals the value; `{ id, equals }` hides it unless that setting equals the value.
   */
  requirement?: string | StepPropertyRequirement;
  options?: StepPropertyOption[];
  /** Grouped options for `multi-toggle` settings. Takes precedence over `options`. */
  optionGroups?: StepPropertyOptionGroup[];
  /** Country data for `country-age-rules` settings. */
  ageCountries?: AgeRestrictionCountry[];
  /** Categories for `country-age-rules` settings. */
  ageCategories?: AgeRestrictionCategory[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  marks?: SliderMark[];
  required?: boolean;
  maxLength?: number;
  lowerLabel?: string;
  middleLabel?: string;
  upperLabel?: string;
  lowerColor?: string;
  middleColor?: string;
  upperColor?: string;
}

// ----------------------------------------------------------------------
// Step property groups
// ----------------------------------------------------------------------

export interface StepPropertyGroup {
  groupId: string;
  groupName: string;
  groupTooltip?: string;
  parentToggle?: string;
  properties: StepProperty[];
}

// ----------------------------------------------------------------------
// Step pricing (injected per step)
// ----------------------------------------------------------------------

export interface StepPricing {
  /** Display label, e.g. "$0.50" or "Free" */
  label: string;
  /** Optional tooltip shown on hover */
  tooltip?: string;
}

// ----------------------------------------------------------------------
// Step definition (available steps palette)
// ----------------------------------------------------------------------

export interface StepDefinition {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  category?: string;
  coupled?: boolean;
  propertyGroups?: StepPropertyGroup[];
}

// ----------------------------------------------------------------------
// Workflow step instance (in the workflow)
// ----------------------------------------------------------------------

export interface WorkflowStep {
  id: string;
  label: string;
  icon?: string;
  instanceId: string;
  propertyGroups?: StepPropertyGroup[];
}

// ----------------------------------------------------------------------
// Workflow template
// ----------------------------------------------------------------------

export interface WorkflowTemplate {
  id: string;
  label: string;
  description?: string;
  steps: string[];
}

// ----------------------------------------------------------------------
// Workflow value (the full workflow state)
// ----------------------------------------------------------------------

/** How many failed attempts an applicant gets before the session fails. */
export interface WorkflowFailureSettings {
  /** Whether the retry cap is enforced. When false, applicants can retry without limit. */
  active: boolean;
  /** Failed attempts allowed (1-10). Required when `active` is true. */
  maxAttempts?: number;
}

export interface WorkflowValue {
  name: string;
  steps: WorkflowStep[];
  /** Retry cap for the workflow. Leave unset to use the API's default: on, 3 attempts. */
  failureSettings?: WorkflowFailureSettings;
}

// ----------------------------------------------------------------------
// WorkflowBuilder props
// ----------------------------------------------------------------------

export interface WorkflowBuilderLabels {
  back?: string;
  save?: string;
  workflowName?: string;
  workflowNamePlaceholder?: string;
  template?: string;
  templatePlaceholder?: string;
  startFromScratch?: string;
  paletteTitle?: string;
  searchPlaceholder?: string;
  emptyTitle?: string;
  noSelection?: string;
  noSelectionHint?: string;
  configureSettings?: string;
  noSettings?: string;
  /** Accessible name of the retry limit control in the header. */
  retryLimit?: string;
  /** Heading of the banner listing why the workflow cannot be saved. */
  issuesTitle?: string;
  categoryAll?: string;
  categoryVerify?: string;
  categoryDocs?: string;
  categoryScreen?: string;
}

export interface RenderToolbarArgs {
  workflow: WorkflowValue;
  setWorkflow: (updater: WorkflowValue | ((prev: WorkflowValue) => WorkflowValue)) => void;
  /**
   * Validates the workflow, then calls `onSave` with the `POST /v1/workflows` body, or
   * `onInvalid` with the reasons it would be rejected.
   */
  save: () => void;
  /** Reasons the current workflow would be rejected by the API. Empty when it is valid. */
  issues: WorkflowIssue[];
}

// ----------------------------------------------------------------------
// Theme (CSS custom property overrides via JS)
// ----------------------------------------------------------------------

export interface WorkflowBuilderTheme {
  /** Primary brand color (buttons, active states). Default: #0781df */
  colorPrimary?: string;
  /** Lighter primary variant (hover borders). Default: #36a3f7 */
  colorPrimaryLight?: string;

  /** Main background color. Default: #ffffff */
  colorBg?: string;
  /** Subtle background (unused areas). Default: #f8fafc */
  colorBgSubtle?: string;
  /** Canvas/drop-zone background. Default: #f1f5f9 */
  colorBgCanvas?: string;

  /** Primary text color. Default: #1e293b */
  colorText?: string;
  /** Secondary text color (descriptions, hints). Default: #64748b */
  colorTextSecondary?: string;
  /** Disabled text color. Default: #94a3b8 */
  colorTextDisabled?: string;

  /** Border and divider color. Default: #e2e8f0 */
  colorBorder?: string;

  /** Success indicator. Default: #22c55e */
  colorSuccess?: string;
  /** Error/destructive indicator. Default: #ef4444 */
  colorError?: string;
  /** Warning indicator. Default: #f59e0b */
  colorWarning?: string;

  /** Font family stack. Default: system UI */
  fontFamily?: string;

  /** Border radius for cards/inputs. Default: 8px */
  radiusMd?: string;
  /** Border radius for small elements. Default: 4px */
  radiusSm?: string;
}

// ----------------------------------------------------------------------
// WorkflowBuilder props
// ----------------------------------------------------------------------

export interface WorkflowBuilderProps {
  /** Initial workflow for uncontrolled use. Build one from an API workflow with `fromWorkflow`. */
  defaultValue?: WorkflowValue;
  /** Current workflow for controlled use, in the builder's own shape. */
  value?: WorkflowValue;
  /** Called on every edit with the workflow in the builder's own shape. */
  onChange?: (workflow: WorkflowValue) => void;
  /**
   * Called when the user saves a valid workflow. `request` is the exact body for
   * `POST /v1/workflows` and can be sent unchanged; `workflow` is the builder's own
   * shape, for consumers that persist editor state.
   */
  onSave?: (request: CreateWorkflowRequest, workflow: WorkflowValue) => void;
  /** Called instead of `onSave` when the workflow would be rejected by the API. */
  onInvalid?: (issues: WorkflowIssue[]) => void;
  onBack?: () => void;

  steps?: StepDefinition[];
  templates?: WorkflowTemplate[];
  disabledStepIds?: string[];
  /** Step IDs to completely hide from the palette — the end user never sees them. */
  hiddenStepIds?: string[];
  /** Per-step pricing labels, keyed by step ID. Shown on palette cards and canvas step cards. */
  stepPricing?: Record<string, StepPricing>;

  disabled?: boolean;
  showPalette?: boolean;
  showSettings?: boolean;
  showHeader?: boolean;
  height?: string;

  labels?: WorkflowBuilderLabels;
  theme?: WorkflowBuilderTheme;

  renderCustomProperty?: (
    property: StepProperty,
    group: StepPropertyGroup,
    step: WorkflowStep,
    onChange: (value: unknown) => void,
  ) => ReactNode | undefined;
  renderToolbar?: (args: RenderToolbarArgs) => ReactNode;

  children?: ReactNode;
}
