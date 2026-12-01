import { Ajv2020 } from 'ajv/dist/2020.js';
import { describe, it, expect } from 'vitest';
import { STEP_CODECS, getCodecByBuilderId } from '../api/codecs.js';
import { fromWorkflow } from '../api/fromWorkflow.js';
import { toCreateWorkflowRequest, validateWorkflow } from '../api/toCreateWorkflowRequest.js';
import { WORKFLOW_STEP_API_IDS, type CreateWorkflowRequest } from '../api/types.js';
import { STEP_PREREQUISITES } from '../data/constants.js';
import { DEFAULT_STEPS, DEFAULT_TEMPLATES } from '../data/defaults.js';
import { buildWorkflowFromTemplate, createStepInstance } from '../utils/helpers.js';
import type { WorkflowStep, WorkflowValue } from '../types.js';
import contract from './fixtures/create-workflow-request.schema.json' with { type: 'json' };

// ----------------------------------------------------------------------
// The contract: `CreateWorkflowRequest` from the deepidv OpenAPI specification
// ----------------------------------------------------------------------

interface StepSchema {
  properties: {
    id: { enum: string[] };
    config?: { properties?: Record<string, unknown> };
  };
}

const ajv = new Ajv2020({ strict: false, allErrors: true });
ajv.addSchema(contract, 'contract');
const validateRequest = ajv.getSchema('contract#/components/schemas/CreateWorkflowRequest');
if (!validateRequest) throw new Error('CreateWorkflowRequest schema not found in fixture');

const stepSchemas = contract.components.schemas.CreateWorkflowRequest.properties.steps.items
  .oneOf as StepSchema[];
const contractStepIds = stepSchemas.map((schema) => schema.properties.id.enum[0] ?? '');
const contractKeys = (apiId: string): string[] =>
  Object.keys(
    stepSchemas.find((schema) => schema.properties.id.enum[0] === apiId)?.properties.config
      ?.properties ?? {},
  );

function expectAccepted(request: CreateWorkflowRequest): void {
  const accepted = validateRequest?.(request);
  expect(validateRequest?.errors ?? [], JSON.stringify(request, null, 2)).toEqual([]);
  expect(accepted).toBe(true);
}

// ----------------------------------------------------------------------
// Builders for test workflows
// ----------------------------------------------------------------------

type Overrides = Record<string, unknown>;

function step(builderId: string, overrides: Overrides = {}): WorkflowStep {
  const definition = DEFAULT_STEPS.find((candidate) => candidate.id === builderId);
  if (!definition) throw new Error(`no default step "${builderId}"`);
  const instance = createStepInstance(definition, `${builderId}-1`);
  for (const [key, value] of Object.entries(overrides)) {
    const [groupId, propId] = key.split('/');
    const property = instance.propertyGroups
      ?.find((group) => group.groupId === groupId)
      ?.properties.find((prop) => prop.id === propId);
    if (!property) throw new Error(`no setting "${key}" on "${builderId}"`);
    property.value = value;
  }
  return instance;
}

const workflowOf = (...steps: WorkflowStep[]): WorkflowValue => ({ name: 'Test workflow', steps });

/** A workflow holding the step plus the step the API requires before it, if any. */
const workflowFor = (variant: WorkflowStep): WorkflowValue => {
  const prerequisiteId = STEP_PREREQUISITES[variant.id];
  return prerequisiteId ? workflowOf(step(prerequisiteId), variant) : workflowOf(variant);
};

/** Settings a step needs before the API will accept it at all. */
const REQUIRED: Record<string, Overrides> = {
  'e-signature': { 'e-signature-settings/template-id': 'tmpl_123' },
  'ip-jurisdiction': { 'ip-jurisdiction-settings/allowed-jurisdictions': { US: true } },
};

/** A second variant per step that turns on the settings hidden behind toggles. */
const CONFIGURED: Record<string, Overrides> = {
  'id-verification': {
    'fraud-analysis-settings/enable-fraud-analysis': true,
    'fraud-analysis-escalation/escalation-type': 'address-verification',
    'fraud-analysis-escalation/escalation-risk-threshold': 75,
    'id-scan-settings/require-secondary-id': true,
    'id-scan-settings/require-tertiary-id': true,
    'age-restriction-settings/minimum-age': [21, 65],
    'expiry-date-settings/expiry-date': 4,
    'valid-countries-settings/accept-all-countries': false,
    'valid-countries-settings/valid-countries': { CA: true, US: true, MX: false },
    'valid-id-types-settings/id-confidence-threshold-enabled': true,
    'valid-id-types-settings/id-confidence-threshold': 85,
    'valid-id-types-settings/valid-id-types-by-country': { 'cid-ng': true },
    're-verification-settings/reverify-by-attestation-enabled': true,
    're-verification-settings/reverify-min-confidence': 97,
    'instant-decision-settings/instant-decision-enabled': true,
    'instant-decision-settings/face-match-threshold': 92,
  },
  'age-estimation': { 'age-restriction-settings/minimum-age': [19, 99] },
  'face-liveness-consent-settings': {
    'consent-steps/face-liveness': true,
    'consent-steps/face-liveness-require-signature': true,
  },
  'deepfake-detection': {
    'deepfake-detection-settings/use-custom-word': true,
    'deepfake-detection-settings/challenge-word': 'lighthouse',
    'bfp-environment-analysis/edge-consistency-weight': 50,
    'bfp-environment-analysis/lighting-coherence-weight': 30,
    'bfp-environment-analysis/compression-artifact-weight': 20,
    'bfp-verdict-thresholds/verdict-thresholds': [60, 80],
  },
  'address-verification': {
    'address-verification-settings/num-questions': '7',
    'address-verification-escalation/enable-address-escalation': true,
  },
  'document-upload': {
    'document-upload-instructions/document-upload-list': [
      {
        text: 'Proof of address',
        id: 'proof_of_address',
        extractions: [{ prompt: 'The postal code', parameter: 'postal_code' }],
      },
      { text: 'Pay stub', optional: true },
    ],
    'document-upload-instructions/minimum-optional-uploads': 1,
    'document-analysis-settings/document-risk-threshold': 40,
  },
  'bank-statement-upload': {
    'bank-statement-settings/statement-period': '6',
    'bank-statement-settings/country': 'usa',
    'analysis-types/fraud-anomaly-detection': true,
  },
  'title-search': { 'title-search-settings/enhanced-title-search': true },
  consent: {
    'consent-settings/consent-text': 'I agree to the checks.',
    'consent-settings/require-signature': true,
  },
  'e-signature': {
    'e-signature-settings/template-id': 'tmpl_123',
    'e-signature-settings/template-name': 'Lease',
    'e-signature-settings/template-signer-count': '2',
    'e-signature-settings/include-sender-as-signer': true,
    'e-signature-settings/sender-role': 'Landlord',
  },
  'ip-jurisdiction': {
    'ip-jurisdiction-settings/allowed-jurisdictions': { US: true, 'US-NJ': true },
    'ip-jurisdiction-settings/blocked-jurisdictions': { 'CA-ON': true },
    'ip-jurisdiction-settings/trusted-ip-list': '10.0.0.1, 10.0.0.2',
    'ip-jurisdiction-escalation/escalation-type': 'nfc-passport',
  },
  'vpn-detection': {
    'vpn-detection-settings/trusted-ip-list': '10.0.0.1',
    'vpn-detection-settings/trusted-asn-list': 'AS15169',
  },
};

/** The same step in country age mode, which swaps the age range for country rules. */
const COUNTRY_MODE: Overrides = {
  'age-restriction-settings/age-restriction-mode': 'country',
  'age-restriction-settings/country-category-restrictions': [
    {
      country: 'Canada',
      categories: [{ id: 'online-gaming', label: 'Online Gaming / Gambling', minimumAge: 19 }],
    },
  ],
};

const variants = (builderId: string): WorkflowStep[] => [
  step(builderId, REQUIRED[builderId]),
  step(builderId, { ...REQUIRED[builderId], ...CONFIGURED[builderId] }),
  ...(builderId === 'id-verification' || builderId === 'age-estimation'
    ? [step(builderId, COUNTRY_MODE)]
    : []),
];

// ----------------------------------------------------------------------

describe('step catalogue matches the Create Workflow API', () => {
  it('offers exactly the steps the API accepts', () => {
    const offered = DEFAULT_STEPS.map((definition) => getCodecByBuilderId(definition.id)?.apiId);
    expect([...offered].sort()).toEqual([...contractStepIds].sort());
    expect([...WORKFLOW_STEP_API_IDS].sort()).toEqual([...contractStepIds].sort());
  });

  it('has one codec per API step and no others', () => {
    expect(STEP_CODECS.map((codec) => codec.apiId).sort()).toEqual([...contractStepIds].sort());
  });

  it.each(DEFAULT_STEPS.map((definition) => definition.id))(
    '%s can set every config key the API accepts, and no others',
    (builderId) => {
      const apiId = getCodecByBuilderId(builderId)?.apiId ?? '';
      const sent = new Set<string>();
      for (const variant of variants(builderId)) {
        const [converted] = toCreateWorkflowRequest(workflowOf(variant)).steps;
        for (const key of Object.keys(converted?.config ?? {})) sent.add(key);
      }
      // Accepted by the API only for Backoffice payload compatibility; the server
      // derives the value itself, so the builder never sends it.
      const derived = new Set(['country_category_minimum_age']);
      const expected = contractKeys(apiId).filter((key) => !derived.has(key));
      expect([...sent].sort()).toEqual(expected.sort());
    },
  );
});

describe('toCreateWorkflowRequest output is accepted by the API schema', () => {
  it.each(DEFAULT_STEPS.map((definition) => definition.id))('%s', (builderId) => {
    for (const variant of variants(builderId)) {
      const workflow = workflowFor(variant);
      expect(validateWorkflow(workflow)).toEqual([]);
      expectAccepted(toCreateWorkflowRequest(workflow));
    }
  });

  it.each(DEFAULT_TEMPLATES.map((template) => template.id))('template %s', (templateId) => {
    const workflow = buildWorkflowFromTemplate(templateId, DEFAULT_TEMPLATES, DEFAULT_STEPS);
    expect(validateWorkflow(workflow)).toEqual([]);
    expectAccepted(toCreateWorkflowRequest(workflow));
  });

  it('sends only id and config per step, with API step ids', () => {
    const request = toCreateWorkflowRequest(
      workflowOf(step('face-liveness'), step('pep-sanctions')),
    );
    expect(request).toEqual({
      name: 'Test workflow',
      steps: [
        {
          id: 'FACE_LIVENESS',
          config: { preferred_liveness_method: 'FaceMovementChallenge', confidence_threshold: 70 },
        },
        { id: 'PEP_SANCTIONS' },
      ],
    });
  });

  it('converts the values whose builder shape differs from the API', () => {
    const [idStep] = toCreateWorkflowRequest(
      workflowOf(step('id-verification', CONFIGURED['id-verification'])),
    ).steps;
    expect(idStep?.config).toMatchObject({
      minimum_age: 21,
      maximum_age: 65,
      expiry_date_years: 4,
      escalation_type: 'address-verification',
      valid_countries: { CA: true, US: true, MX: false },
    });

    const [address] = toCreateWorkflowRequest(
      workflowOf(step('address-verification', CONFIGURED['address-verification'])),
    ).steps;
    expect(address?.config?.num_questions).toBe(7);

    const [documents] = toCreateWorkflowRequest(
      workflowOf(step('document-upload', CONFIGURED['document-upload'])),
    ).steps;
    expect(documents?.config?.documents).toEqual([
      {
        id: 'proof_of_address',
        description: 'Proof of address',
        extractions: [{ prompt: 'The postal code', parameter: 'postal_code' }],
      },
      { id: 'document1', description: 'Pay stub', optional: true },
    ]);

    const [ip] = toCreateWorkflowRequest(
      workflowOf(step('ip-jurisdiction', CONFIGURED['ip-jurisdiction'])),
    ).steps;
    expect(ip?.config?.allowed_jurisdictions).toEqual(['US', 'US-NJ']);
  });

  it('leaves out settings that only apply while their toggle is on', () => {
    const [idStep] = toCreateWorkflowRequest(workflowOf(step('id-verification'))).steps;
    for (const key of [
      'escalation_type',
      'escalation_risk_threshold',
      'valid_countries',
      'id_confidence_threshold',
      'reverify_min_confidence',
      'instant_decision_enabled',
    ]) {
      expect(idStep?.config).not.toHaveProperty(key);
    }
    const [deepfake] = toCreateWorkflowRequest(workflowOf(step('deepfake-detection'))).steps;
    expect(deepfake?.config).not.toHaveProperty('challenge_word');
  });

  it('sends the retry limit only when it is set', () => {
    const base = workflowOf(step('pep-sanctions'));
    expect(toCreateWorkflowRequest(base)).not.toHaveProperty('failure_settings');

    const capped = toCreateWorkflowRequest({
      ...base,
      failureSettings: { active: true, maxAttempts: 5 },
    });
    expect(capped.failure_settings).toEqual({ active: true, max_attempts: 5 });
    expectAccepted(capped);

    const unlimited = toCreateWorkflowRequest({ ...base, failureSettings: { active: false } });
    expect(unlimited.failure_settings).toEqual({ active: false });
    expectAccepted(unlimited);
  });

  it('trims the workflow name', () => {
    expect(toCreateWorkflowRequest({ name: '  KYC  ', steps: [step('pep-sanctions')] }).name).toBe(
      'KYC',
    );
  });

  it('throws for a step the API does not accept', () => {
    const custom: WorkflowStep = { id: 'custom-form', label: 'Custom Form', instanceId: 'cf-1' };
    expect(() => toCreateWorkflowRequest(workflowOf(custom))).toThrow(/custom-form/);
  });
});

describe('values saved by version 0.2 still convert', () => {
  it('reads settings from the group ids 0.2 used', () => {
    const legacy: WorkflowStep = {
      id: 'custom-prompt',
      label: 'Custom Photo',
      instanceId: 'custom-prompt-1',
      propertyGroups: [
        {
          groupId: 'custom-prompt-settings',
          groupName: 'Photo Prompts',
          properties: [
            {
              id: 'custom-prompts-list',
              label: 'Prompts',
              type: 'text-list',
              value: [{ text: 'Hold up your card' }],
            },
          ],
        },
      ],
    };
    const request = toCreateWorkflowRequest(workflowOf(legacy));
    expect(request.steps).toEqual([
      { id: 'CUSTOM_PROMPT', config: { prompts: [{ text: 'Hold up your card' }] } },
    ]);
    expectAccepted(request);
  });

  it('converts the 0.2 consent step as face-liveness consent', () => {
    const legacy: WorkflowStep = {
      id: 'consent',
      label: 'Consent',
      instanceId: 'consent-1',
      propertyGroups: [
        {
          groupId: 'consent-steps',
          groupName: 'Step Consent',
          properties: [
            { id: 'face-liveness', label: 'Face Liveness', type: 'boolean', value: true },
            {
              id: 'face-liveness-require-signature',
              label: 'Require Signature',
              type: 'boolean',
              value: true,
            },
          ],
        },
      ],
    };
    const request = toCreateWorkflowRequest(workflowOf(legacy));
    expect(request.steps).toEqual([
      {
        id: 'FACE_LIVENESS_CONSENT_SETTINGS',
        config: { face_liveness: true, require_signature: true },
      },
    ]);
    expectAccepted(request);
  });
});

describe('fromWorkflow', () => {
  it.each(DEFAULT_STEPS.map((definition) => definition.id))(
    '%s survives a round trip through the API shape',
    (builderId) => {
      for (const variant of variants(builderId)) {
        const request = toCreateWorkflowRequest(workflowOf(variant));
        expect(toCreateWorkflowRequest(fromWorkflow(request))).toEqual(request);
      }
    },
  );

  it('loads a GET /v1/workflows/{id} response', () => {
    const value = fromWorkflow({
      id: 'wf_1',
      name: 'Identity flow',
      status: 'active',
      organization_id: 'org_1',
      failure_settings: { active: true, max_attempts: 4 },
      steps: [
        { id: 'ID_VERIFICATION', config: { minimum_age: 21, require_secondary_id: true } },
        { id: 'FACE_LIVENESS', config: { confidence_threshold: 80 } },
      ],
    } as Parameters<typeof fromWorkflow>[0]);

    expect(value.name).toBe('Identity flow');
    expect(value.failureSettings).toEqual({ active: true, maxAttempts: 4 });
    expect(value.steps.map((s) => [s.id, s.label])).toEqual([
      ['id-verification', 'ID Verification'],
      ['face-liveness', 'Face Liveness'],
    ]);
    const read = (index: number, propId: string): unknown =>
      value.steps[index]?.propertyGroups
        ?.flatMap((group) => group.properties)
        .find((prop) => prop.id === propId)?.value;
    expect(read(0, 'minimum-age')).toEqual([21, 100]);
    expect(read(0, 'require-secondary-id')).toBe(true);
    // Settings the workflow does not mention keep the builder's defaults.
    expect(read(0, 'face-front-photo-only')).toBe(true);
    expect(read(1, 'confidence-threshold')).toBe(80);
  });

  it('leaves out steps the builder has no definition for', () => {
    const value = fromWorkflow({
      name: 'Mixed',
      steps: [{ id: 'KYB', config: {} }, { id: 'PEP_SANCTIONS' }],
    });
    expect(value.steps.map((s) => s.id)).toEqual(['pep-sanctions']);
  });
});

describe('validateWorkflow', () => {
  const codes = (workflow: WorkflowValue): string[] =>
    validateWorkflow(workflow).map((issue) => issue.code);

  it('accepts a valid workflow', () => {
    expect(validateWorkflow(workflowOf(step('id-verification'), step('face-liveness')))).toEqual(
      [],
    );
  });

  it('requires a name of at most 255 characters', () => {
    expect(codes({ name: '   ', steps: [step('pep-sanctions')] })).toEqual(['name_required']);
    expect(codes({ name: 'x'.repeat(256), steps: [step('pep-sanctions')] })).toEqual([
      'name_too_long',
    ]);
  });

  it('requires between 1 and 10 steps', () => {
    expect(codes({ name: 'Empty', steps: [] })).toEqual(['no_steps']);
    const eleven = DEFAULT_STEPS.filter((definition) => !REQUIRED[definition.id])
      .slice(0, 11)
      .map((definition) => step(definition.id));
    expect(codes(workflowOf(...eleven))).toContain('too_many_steps');
  });

  it('rejects a step used twice', () => {
    const issues = validateWorkflow(workflowOf(step('face-liveness'), step('face-liveness')));
    expect(issues.map((issue) => issue.code)).toEqual(['duplicate_step']);
    expect(issues[0]?.stepId).toBe('face-liveness');
  });

  it('rejects steps the API does not accept', () => {
    const custom: WorkflowStep = { id: 'kyb', label: 'KYB', instanceId: 'kyb-1' };
    expect(codes(workflowOf(custom))).toEqual(['unsupported_step']);
  });

  it('requires bank statement analysis to follow the bank statement upload', () => {
    const upload = step('bank-statement-upload');
    const analysis = step('ai-bank-statement-analysis');
    expect(codes(workflowOf(upload, analysis))).toEqual([]);
    expect(codes(workflowOf(analysis, upload))).toEqual(['missing_prerequisite']);
    expect(codes(workflowOf(analysis))).toEqual(['missing_prerequisite']);
  });

  it('requires a retry limit between 1 and 10 when the cap is on', () => {
    const base = workflowOf(step('pep-sanctions'));
    expect(codes({ ...base, failureSettings: { active: true } })).toEqual([
      'invalid_failure_settings',
    ]);
    expect(codes({ ...base, failureSettings: { active: true, maxAttempts: 11 } })).toEqual([
      'invalid_failure_settings',
    ]);
    expect(codes({ ...base, failureSettings: { active: false } })).toEqual([]);
  });

  it.each([
    ['e-signature', {}, 'template_id'],
    [
      'e-signature',
      {
        'e-signature-settings/template-id': 'tmpl_1',
        'e-signature-settings/template-signer-count': '2',
      },
      'include_sender_as_signer',
    ],
    [
      'e-signature',
      {
        'e-signature-settings/template-id': 'tmpl_1',
        'e-signature-settings/template-signer-count': '2',
        'e-signature-settings/include-sender-as-signer': true,
      },
      'sender_role',
    ],
    ['ip-jurisdiction', {}, 'allowed_jurisdictions'],
    [
      'deepfake-detection',
      { 'deepfake-detection-settings/use-custom-word': true },
      'challenge_word',
    ],
    [
      'deepfake-detection',
      { 'bfp-environment-analysis/edge-consistency-weight': 60 },
      'edge_consistency_weight',
    ],
    [
      'deepfake-detection',
      { 'bfp-verdict-thresholds/verdict-thresholds': [80, 60] },
      'verdict_thresholds',
    ],
    ['custom-prompt', { 'custom-instructions/custom-prompts-list': [] }, 'prompts'],
    [
      'document-upload',
      { 'document-upload-instructions/document-upload-list': [{ text: '' }] },
      'documents',
    ],
    [
      'document-upload',
      {
        'document-upload-instructions/document-upload-list': [
          { text: 'A', id: 'same' },
          { text: 'B', id: 'same' },
        ],
      },
      'documents',
    ],
    [
      'document-upload',
      { 'document-upload-instructions/document-upload-list': [{ text: 'A', id: 'id_front' }] },
      'documents',
    ],
    [
      'document-upload',
      { 'document-upload-instructions/minimum-optional-uploads': 2 },
      'minimum_optional_uploads',
    ],
  ] as [string, Overrides, string][])('%s with %o reports %s', (builderId, overrides, path) => {
    const issues = validateWorkflow(workflowOf(step(builderId, overrides)));
    expect(issues.map((issue) => [issue.code, issue.path])).toContainEqual([
      'invalid_config',
      path,
    ]);
  });
});
