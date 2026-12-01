# @deepidv/ui-workflow-builder

Visual workflow builder for DeepIDV identity verification pipelines.

## Install

```bash
npm install @deepidv/ui-workflow-builder
```

## Usage

```tsx
import { WorkflowBuilder } from '@deepidv/ui-workflow-builder';
import '@deepidv/ui-workflow-builder/styles.css';

function App() {
  return (
    <WorkflowBuilder
      onSave={(request) => createWorkflow(request)}
      onInvalid={(issues) => console.warn(issues)}
    />
  );
}
```

## Saving to the deepidv API

`onSave` receives the exact body of `POST /v1/workflows` as its first argument. Send it
unchanged from your server, where your API key lives:

```ts
// On your server
async function createWorkflow(request: CreateWorkflowRequest) {
  const response = await fetch('https://api.deepidv.com/v1/workflows', {
    method: 'POST',
    headers: { 'x-api-key': process.env.DEEPIDV_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify(request),
  });
  return response.json();
}
```

The request looks like this (each step's `config` is shortened here):

```json
{
  "name": "KYC + Liveness",
  "steps": [
    { "id": "ID_VERIFICATION", "config": { "minimum_age": 18, "maximum_age": 100 } },
    { "id": "FACE_LIVENESS", "config": { "confidence_threshold": 70 } },
    { "id": "PEP_SANCTIONS" }
  ]
}
```

Save is blocked while the API would reject the workflow. The builder lists the reasons
above the canvas, marks the affected step, and calls `onInvalid` with the same list
instead of `onSave`. It checks:

- the workflow name (required, at most 255 characters)
- the number of steps (1 to 10) and that each step is used once
- steps that must follow another step (AI Bank Analysis after Bank Statement)
- each step's own rules, such as a required e-signature template id
- the retry limit (1 to 10 attempts when on)

The default palette is exactly the 25 steps the Create Workflow API accepts, with every
setting the API accepts and the same defaults.

### Loading an existing workflow

`fromWorkflow` turns a workflow returned by the API into the builder's value:

```tsx
import { WorkflowBuilder, fromWorkflow } from '@deepidv/ui-workflow-builder';

// `workflow` is the `workflow` object from GET /v1/workflows/{id}
<WorkflowBuilder defaultValue={fromWorkflow(workflow)} onSave={createWorkflow} />;
```

### Converting without the Save button

`onChange` and `value` use the builder's own shape, which carries labels and option lists
for the editor. Convert it yourself when you save from your own UI:

```ts
import { toCreateWorkflowRequest, validateWorkflow } from '@deepidv/ui-workflow-builder';

const issues = validateWorkflow(workflow);
if (issues.length === 0) await createWorkflow(toCreateWorkflowRequest(workflow));
```

### Tailwind host

The component ships its own `deepidv--` prefixed CSS. No Tailwind configuration is needed.
The stylesheet is fully scoped and will not bleed into or be affected by your host styles.

```tsx
// Works alongside Tailwind with no conflicts
import { WorkflowBuilder } from '@deepidv/ui-workflow-builder';
import '@deepidv/ui-workflow-builder/styles.css';

function Page() {
  return (
    <div className="h-screen bg-gray-50">
      <WorkflowBuilder height="100%" />
    </div>
  );
}
```

### Controlled mode

```tsx
const [workflow, setWorkflow] = useState<WorkflowValue>({ name: '', steps: [] });

<WorkflowBuilder
  value={workflow}
  onChange={setWorkflow}
  onSave={(request) => createWorkflow(request)}
/>;
```

### Theming

Override CSS custom properties on the `.deepidv--workflow-builder` root:

```css
.deepidv--workflow-builder {
  --deepidv-color-primary: #6366f1;
  --deepidv-color-primary-light: #818cf8;
  --deepidv-font-family: 'Inter', sans-serif;
}
```

## Props

| Prop                   | Type                                                     | Default            | Description                                                                    |
| ---------------------- | -------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------ |
| `value`                | `WorkflowValue`                                          | —                  | Controlled workflow state                                                      |
| `defaultValue`         | `WorkflowValue`                                          | —                  | Initial uncontrolled state                                                     |
| `onChange`             | `(workflow) => void`                                     | —                  | Called on every change                                                         |
| `onSave`               | `(request, workflow) => void`                            | —                  | Called on save of a valid workflow. `request` is the `POST /v1/workflows` body |
| `onInvalid`            | `(issues) => void`                                       | —                  | Called instead of `onSave` when the API would reject the workflow              |
| `onBack`               | `() => void`                                             | —                  | Back button callback                                                           |
| `steps`                | `StepDefinition[]`                                       | Built-in steps     | Available steps in palette                                                     |
| `templates`            | `WorkflowTemplate[]`                                     | Built-in templates | Available templates                                                            |
| `disabledStepIds`      | `string[]`                                               | `[]`               | Steps disabled in palette                                                      |
| `hiddenStepIds`        | `string[]`                                               | `[]`               | Steps hidden from the palette                                                  |
| `stepPricing`          | `Record<string, StepPricing>`                            | —                  | Price badge per step id                                                        |
| `disabled`             | `boolean`                                                | `false`            | Disable all interactions                                                       |
| `showPalette`          | `boolean`                                                | `true`             | Show left step palette                                                         |
| `showSettings`         | `boolean`                                                | `true`             | Show right settings panel                                                      |
| `showHeader`           | `boolean`                                                | `true`             | Show built-in header                                                           |
| `height`               | `string`                                                 | `'100%'`           | Container height                                                               |
| `labels`               | `WorkflowBuilderLabels`                                  | `{}`               | i18n label overrides                                                           |
| `renderCustomProperty` | `(property, group, step, onChange) => ReactNode`         | —                  | Custom property renderer                                                       |
| `renderToolbar`        | `({ workflow, setWorkflow, save, issues }) => ReactNode` | —                  | Custom toolbar renderer                                                        |

## Exports

```ts
// Components
export { WorkflowBuilder, StepPalette, StepSettingsPanel };

// deepidv API contract
export { toCreateWorkflowRequest, validateWorkflow, fromWorkflow };
export { WORKFLOW_STEP_API_IDS, MAX_WORKFLOW_STEPS, MAX_WORKFLOW_NAME_LENGTH, MAX_FAILURE_ATTEMPTS };

// Constants
export { DEFAULT_STEPS, DEFAULT_TEMPLATES, COUPLED_STEPS, STEP_PREREQUISITES, STEP_ICON_GRADIENTS };

// Utilities
export { getStepGradient, getStepIcon, getStepDescription, buildWorkflowFromTemplate, createStepInstance };

// Types
export type { CreateWorkflowRequest, CreateWorkflowStep, ApiWorkflow, WorkflowIssue, WorkflowStepApiId, ... };
export type { WorkflowBuilderProps, WorkflowValue, WorkflowStep, StepDefinition, StepProperty, ... };
```

## Migrating from 0.2

- **`onSave`** now receives the API request body first and the builder's value second.
  If you were reshaping the old value before calling the API, delete that code and send
  the first argument as it is. If you stored the old value, read the second argument.
- **`renderToolbar`** receives `save()` and `issues` in place of `onSave`. Call `save()`
  from your own button.
- **Steps.** `custom-form` and `kyb` are gone: the Create Workflow API does not accept
  them. `consent` is now the API's consent step (consent text and signature); the two
  face-liveness toggles it used to hold moved to the new Face Liveness Consent step.
  A `consent` step saved by 0.2 still converts correctly.
- **`serializeWorkflowForSave`** is deprecated. Use `toCreateWorkflowRequest`.
- **Custom `steps`.** Steps whose id is not one of the built-in ones cannot be saved to
  the API; `validateWorkflow` reports them as `unsupported_step`.

## Keeping in step with the API

Two generated files tie the builder to its sources. Regenerate them when either changes:

```bash
# Option lists (countries, states, ID types, jurisdictions, age rules) from deepidv-backoffice
node scripts/gen-options.mjs ../../../../deepidv-backoffice/src

# The Create Workflow request schema the tests validate against, from deepidv-open-api
node scripts/gen-contract-schema.mjs ../../../../deepidv-open-api origin/main
```

`src/__tests__/api-contract.test.ts` then fails if the builder offers a step or setting
the API does not accept, or misses one it does.
