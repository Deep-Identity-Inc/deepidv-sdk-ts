# @deepidv/ui-workflow-builder

## 0.3.0

### Minor Changes

- 78f6fb2: The workflow builder now speaks the Create Workflow API's shape (DIDV-1168). `onSave` receives the exact `POST /v1/workflows` body as its first argument, so it can be sent unchanged; the builder's own value is the second argument. Save is blocked while the API would reject the workflow, with the reasons shown in the builder and passed to the new `onInvalid` prop.

  **Breaking:** `onSave`'s first argument changed from the builder's value to the API request. `renderToolbar` receives `save()` and `issues` in place of `onSave`. The `custom-form` and `kyb` steps are removed because the API does not accept them, and `consent` is now the API's consent step, with its former face-liveness toggles moved to a new Face Liveness Consent step.

  Added `toCreateWorkflowRequest`, `validateWorkflow` and `fromWorkflow` (loads a workflow returned by the API into the builder). The default palette is now exactly the 25 steps the API accepts, with every setting the API accepts: seven new steps for age verification, phone intelligence, e-signature, white label and face-liveness consent, the four iGaming steps, the full ID verification, deepfake, document upload, bank statement and title search settings, and a workflow retry limit. `serializeWorkflowForSave` is deprecated.

## 0.2.0

### Minor Changes

- 8c50c14: Add a `stepPricing` prop for showing per-step price badges (with a new `StepPricing` type), and expand the consent step with

## 0.1.0

### Minor Changes

- e66bf29: Add workflow builder UI component package with visual step palette, drag-and-drop reordering, step settings panel, and theme customization support.
