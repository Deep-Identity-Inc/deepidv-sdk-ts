import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { WorkflowBuilder } from '../components/WorkflowBuilder.js';
import { COUPLED_STEPS, STEP_ICON_GRADIENTS } from '../data/constants.js';
import { DEFAULT_STEPS, DEFAULT_TEMPLATES } from '../data/defaults.js';
import {
  serializeWorkflowForSave,
  buildWorkflowFromTemplate,
  getStepGradient,
} from '../utils/helpers.js';
import { createStepInstance } from '../utils/helpers.js';
import type { WorkflowIssue } from '../api/types.js';
import type { WorkflowValue } from '../types.js';

/** A workflow holding the first `count` default steps that need no setup to be valid. */
function workflowWithSteps(count: number): WorkflowValue {
  const steps = DEFAULT_STEPS.filter(
    (definition) => !['e-signature', 'ip-jurisdiction'].includes(definition.id),
  )
    .slice(0, count)
    .map((definition) => createStepInstance(definition, `${definition.id}-1`));
  return { name: 'Limits', steps };
}

// ----------------------------------------------------------------------
// Render tests
// ----------------------------------------------------------------------

describe('WorkflowBuilder', () => {
  it('renders without crashing', () => {
    const { container } = render(<WorkflowBuilder />);
    const root = container.querySelector('.deepidv--workflow-builder');
    expect(root).toBeTruthy();
  });

  it('renders empty state when no steps', () => {
    render(<WorkflowBuilder />);
    expect(screen.getByText(/Drag a service from the panel/i)).toBeTruthy();
  });

  it('renders with a controlled value', () => {
    const value: WorkflowValue = {
      name: 'Test Workflow',
      steps: [{ id: 'id-verification', label: 'ID Verification', instanceId: 'id-verification-1' }],
    };
    render(<WorkflowBuilder value={value} />);
    expect(screen.getByText('ID Verification')).toBeTruthy();
  });

  it('calls onChange when workflow changes', () => {
    const onChange = vi.fn();
    render(
      <WorkflowBuilder onChange={onChange} steps={DEFAULT_STEPS} templates={DEFAULT_TEMPLATES} />,
    );
    // The palette cards should be clickable to add steps
    fireEvent.click(screen.getByText('ID Verification'));
    expect(onChange).toHaveBeenCalled();
  });

  it('calls onSave with the POST /v1/workflows body', () => {
    const onSave = vi.fn();
    const onInvalid = vi.fn();
    render(
      <WorkflowBuilder
        onSave={onSave}
        onInvalid={onInvalid}
        steps={DEFAULT_STEPS}
        templates={DEFAULT_TEMPLATES}
      />,
    );
    fireEvent.change(screen.getByPlaceholderText('Enter workflow name'), {
      target: { value: 'KYC' },
    });
    fireEvent.click(screen.getByText('Face Liveness'));
    fireEvent.click(screen.getByText('Save Workflow'));

    expect(onInvalid).not.toHaveBeenCalled();
    expect(onSave).toHaveBeenCalledTimes(1);
    const [request, workflow] = onSave.mock.calls[0] as [unknown, WorkflowValue];
    expect(request).toEqual({
      name: 'KYC',
      steps: [
        {
          id: 'FACE_LIVENESS',
          config: { preferred_liveness_method: 'FaceMovementChallenge', confidence_threshold: 70 },
        },
      ],
    });
    // The second argument is the builder's own value, for consumers that store it.
    expect(workflow.steps[0]?.id).toBe('face-liveness');
  });

  it('blocks save and reports why when the API would reject the workflow', () => {
    const onSave = vi.fn();
    const onInvalid = vi.fn();
    render(<WorkflowBuilder onSave={onSave} onInvalid={onInvalid} />);
    expect(screen.queryByRole('alert')).toBeNull();

    fireEvent.click(screen.getByText('Save Workflow'));

    expect(onSave).not.toHaveBeenCalled();
    const [issues] = onInvalid.mock.calls[0] as [WorkflowIssue[]];
    expect(issues.map((issue) => issue.code)).toEqual(['name_required', 'no_steps']);
    const alert = screen.getByRole('alert');
    expect(within(alert).getByText('Give the workflow a name.')).toBeTruthy();
    expect(within(alert).getByText('Add at least one step.')).toBeTruthy();
  });

  it('marks the step whose settings are invalid', () => {
    const value: WorkflowValue = {
      name: 'Signing',
      steps: DEFAULT_STEPS.filter((definition) => definition.id === 'e-signature').map(
        (definition) => createStepInstance(definition, 'e-signature-1'),
      ),
    };
    const { container } = render(<WorkflowBuilder value={value} steps={DEFAULT_STEPS} />);
    expect(container.querySelector('[data-invalid="true"]')).toBeNull();
    fireEvent.click(screen.getByText('Save Workflow'));
    expect(container.querySelector('.deepidv--step-card[data-invalid="true"]')).toBeTruthy();
    expect(screen.getByText('E-Signature: Enter the DeepSign template id.')).toBeTruthy();
  });

  it('sends the retry limit chosen in the header', () => {
    const onSave = vi.fn();
    render(<WorkflowBuilder defaultValue={workflowWithSteps(1)} onSave={onSave} />);
    fireEvent.change(screen.getByLabelText('Retry limit'), { target: { value: '5' } });
    fireEvent.click(screen.getByText('Save Workflow'));
    const [request] = onSave.mock.calls[0] as [{ failure_settings?: unknown }];
    expect(request.failure_settings).toEqual({ active: true, max_attempts: 5 });
  });

  it('stops adding steps at the API limit of 10', () => {
    const onChange = vi.fn();
    render(
      <WorkflowBuilder
        defaultValue={workflowWithSteps(10)}
        onChange={onChange}
        steps={DEFAULT_STEPS}
        templates={DEFAULT_TEMPLATES}
      />,
    );
    expect(screen.getByText(/at most 10 steps/i)).toBeTruthy();
    fireEvent.click(screen.getByText('White Label'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('gives renderToolbar a save function and the current issues', () => {
    const onSave = vi.fn();
    render(
      <WorkflowBuilder
        defaultValue={workflowWithSteps(1)}
        onSave={onSave}
        renderToolbar={({ save, issues }) => (
          <button type="button" onClick={save}>
            Custom save ({issues.length})
          </button>
        )}
      />,
    );
    fireEvent.click(screen.getByText('Custom save (0)'));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('hides palette when showPalette is false', () => {
    const { container } = render(<WorkflowBuilder showPalette={false} />);
    expect(container.querySelector('.deepidv--palette')).toBeNull();
  });

  it('hides settings when showSettings is false', () => {
    const { container } = render(<WorkflowBuilder showSettings={false} />);
    expect(container.querySelector('.deepidv--settings')).toBeNull();
  });

  it('hides header when showHeader is false', () => {
    const { container } = render(<WorkflowBuilder showHeader={false} />);
    expect(container.querySelector('.deepidv--header')).toBeNull();
  });

  it('all CSS classes are deepidv-- prefixed', () => {
    const value: WorkflowValue = {
      name: 'Test',
      steps: [{ id: 'id-verification', label: 'ID Verification', instanceId: 'id-1' }],
    };
    const { container } = render(<WorkflowBuilder value={value} />);
    const allElements = container.querySelectorAll('[class]');
    for (const el of allElements) {
      const classes = el.className.split(/\s+/).filter(Boolean);
      for (const cls of classes) {
        expect(cls.startsWith('deepidv--')).toBe(true);
      }
    }
  });
});

// ----------------------------------------------------------------------
// Constants tests
// ----------------------------------------------------------------------

describe('Constants', () => {
  it('DEFAULT_STEPS has expected steps', () => {
    const ids = DEFAULT_STEPS.map((s) => s.id);
    expect(ids).toContain('id-verification');
    expect(ids).toContain('face-liveness');
    expect(ids).toContain('deepfake-detection');
  });

  it('DEFAULT_TEMPLATES has expected templates', () => {
    const ids = DEFAULT_TEMPLATES.map((t) => t.id);
    expect(ids).toContain('kyc-onboarding');
    expect(ids).toContain('lending');
  });

  it('COUPLED_STEPS defines mutual bank statement coupling', () => {
    expect(COUPLED_STEPS['bank-statement-upload']).toContain('ai-bank-statement-analysis');
    expect(COUPLED_STEPS['ai-bank-statement-analysis']).toContain('bank-statement-upload');
  });

  it('STEP_ICON_GRADIENTS has entries for all default steps', () => {
    for (const step of DEFAULT_STEPS) {
      expect(STEP_ICON_GRADIENTS[step.id]).toBeDefined();
    }
  });
});

// ----------------------------------------------------------------------
// Utility tests
// ----------------------------------------------------------------------

// The deprecated serializer keeps its 0.2 behaviour until it is removed.
/* eslint-disable @typescript-eslint/no-deprecated */
describe('serializeWorkflowForSave', () => {
  it('serializes steps with property groups', () => {
    const steps = [
      {
        id: 'id-verification',
        label: 'ID Verification',
        instanceId: 'id-1',
        propertyGroups: [
          {
            groupId: 'fraud-analysis-settings',
            groupName: 'Fraud Analysis',
            properties: [
              {
                id: 'enable-fraud-analysis',
                label: 'Enable',
                type: 'boolean' as const,
                value: true,
              },
            ],
          },
        ],
      },
    ];
    const result = serializeWorkflowForSave(steps);
    expect(result).toHaveLength(1);
    expect(result[0]?.config['fraud-analysis-settings']?.['enable-fraud-analysis']).toBe(true);
  });

  it('serializes range values as lower/upper object', () => {
    const steps = [
      {
        id: 'test',
        label: 'Test',
        instanceId: 'test-1',
        propertyGroups: [
          {
            groupId: 'age',
            groupName: 'Age',
            properties: [{ id: 'range', label: 'Range', type: 'range' as const, value: [18, 65] }],
          },
        ],
      },
    ];
    const result = serializeWorkflowForSave(steps);
    expect(result[0]?.config['age']?.['range']).toEqual({ lower: 18, upper: 65 });
  });
});

/* eslint-enable @typescript-eslint/no-deprecated */

describe('buildWorkflowFromTemplate', () => {
  it('builds a workflow from a template', () => {
    const result = buildWorkflowFromTemplate('kyc-onboarding', DEFAULT_TEMPLATES, DEFAULT_STEPS);
    expect(result.name).toBe('KYC Onboarding');
    expect(result.steps.length).toBe(4);
    expect(result.steps[0]?.id).toBe('id-verification');
    // A step carries only its own fields, not the catalogue's description or category.
    expect(Object.keys(result.steps[0] ?? {}).sort()).toEqual(
      ['icon', 'id', 'instanceId', 'label', 'propertyGroups'].sort(),
    );
  });

  it('returns empty workflow for unknown template', () => {
    const result = buildWorkflowFromTemplate('nonexistent', DEFAULT_TEMPLATES, DEFAULT_STEPS);
    expect(result.name).toBe('');
    expect(result.steps).toHaveLength(0);
  });
});

describe('getStepGradient', () => {
  it('returns gradient for known step', () => {
    const gradient = getStepGradient('id-verification');
    expect(gradient).toContain('linear-gradient');
  });

  it('returns fallback for unknown step', () => {
    const gradient = getStepGradient('nonexistent');
    expect(gradient).toContain('#8E8E93');
  });
});

// ----------------------------------------------------------------------
// Settings panel
// ----------------------------------------------------------------------

describe('step settings', () => {
  const renderStep = (
    stepId: string,
    onChange = vi.fn<(workflow: WorkflowValue) => void>(),
  ): { container: HTMLElement; onChange: typeof onChange } => {
    const value: WorkflowValue = {
      name: 'Settings',
      steps: DEFAULT_STEPS.filter((definition) => definition.id === stepId).map((definition) =>
        createStepInstance(definition, `${stepId}-1`),
      ),
    };
    const { container } = render(
      <WorkflowBuilder defaultValue={value} onChange={onChange} steps={DEFAULT_STEPS} />,
    );
    const card = container.querySelector('.deepidv--step-card');
    if (!card) throw new Error(`no step card for ${stepId}`);
    fireEvent.click(card);
    return { container, onChange };
  };

  const lastValue = (
    onChange: ReturnType<typeof vi.fn<(workflow: WorkflowValue) => void>>,
    propId: string,
  ): unknown =>
    onChange.mock.calls
      .at(-1)?.[0]
      .steps[0]?.propertyGroups?.flatMap((group) => group.properties)
      .find((prop) => prop.id === propId)?.value;

  it.each(DEFAULT_STEPS.map((definition) => definition.id))(
    'renders the settings of %s',
    (stepId) => {
      const { container } = renderStep(stepId);
      const definition = DEFAULT_STEPS.find((candidate) => candidate.id === stepId);
      const panel = container.querySelector('.deepidv--settings');
      expect(panel).toBeTruthy();
      for (const group of definition?.propertyGroups ?? []) {
        // Groups behind a toggle that is off by default stay hidden.
        if (group.parentToggle || !group.groupName) continue;
        expect(panel?.textContent).toContain(group.groupName);
      }
    },
  );

  it('edits a checklist setting as a map of flags', () => {
    const { container, onChange } = renderStep('title-search');
    const checkbox = within(container.querySelector('.deepidv--multi-toggle') as HTMLElement)
      .getByText('Latitude')
      .closest('label')
      ?.querySelector('input');
    if (!checkbox) throw new Error('no Latitude checkbox');
    fireEvent.click(checkbox);
    expect(lastValue(onChange, 'location-info-fields')).toMatchObject({
      latitude: false,
      longitude: true,
    });
  });

  it('edits documents, including optional flags and extractions', () => {
    const { onChange } = renderStep('document-upload');
    fireEvent.click(screen.getByText('Add document'));
    fireEvent.change(screen.getAllByLabelText('Document description')[1] as HTMLElement, {
      target: { value: 'Pay stub' },
    });
    fireEvent.click(screen.getAllByText('Optional')[1] as HTMLElement);
    fireEvent.click(screen.getAllByText('+ Extract a value')[1] as HTMLElement);
    fireEvent.change(screen.getByLabelText('Extraction parameter'), {
      target: { value: 'net_pay' },
    });
    expect(lastValue(onChange, 'document-upload-list')).toEqual([
      { text: 'Document 1' },
      { text: 'Pay stub', optional: true, extractions: [{ prompt: '', parameter: 'net_pay' }] },
    ]);
  });

  it('builds country age rules from the legal minimum ages', () => {
    const { container, onChange } = renderStep('age-estimation');
    fireEvent.change(screen.getByLabelText('Mode'), { target: { value: 'country' } });
    expect(container.querySelector('.deepidv--age-rules')).toBeTruthy();
    fireEvent.click(screen.getByText('Online Gaming / Gambling'));
    fireEvent.change(screen.getByLabelText('Add a country'), { target: { value: 'Canada' } });
    const rules = lastValue(onChange, 'country-category-restrictions') as {
      country: string;
      categories: { id: string; minimumAge: number }[];
    }[];
    expect(rules).toHaveLength(1);
    expect(rules[0]?.country).toBe('Canada');
    expect(rules[0]?.categories[0]?.id).toBe('online-gaming');
    expect(typeof rules[0]?.categories[0]?.minimumAge).toBe('number');
  });

  it('shows a setting only while the setting it depends on allows it', () => {
    renderStep('id-verification');
    expect(screen.queryByText('Accepted Countries')).toBeNull();
    fireEvent.click(screen.getByText('Accept All Countries'));
    expect(screen.getByText('Accepted Countries')).toBeTruthy();
  });
});
