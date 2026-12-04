import type {
  SliderMark,
  StepDefinition,
  StepProperty,
  StepPropertyGroup,
  StepPropertyOptionGroup,
  WorkflowTemplate,
} from '../types.js';
import {
  AGE_RESTRICTION_CATEGORIES,
  AGE_RESTRICTION_COUNTRIES,
  COUNTRY_ID_TYPE_OPTION_GROUPS,
  COUNTRY_OPTION_GROUPS,
  ID_TYPE_OPTION_GROUPS,
  JURISDICTION_OPTION_GROUPS,
  STATE_OPTION_GROUPS,
} from './options.js';

// ----------------------------------------------------------------------
// The default catalogue is exactly the step list the public Create Workflow API
// accepts. Group ids, setting ids and default values match what the API stores
// (deepidv-open-api, src/config/workflow-step-config), so a step left untouched
// saves the same workflow as one created through the API with no config.
// ----------------------------------------------------------------------

const PERCENT_MARKS: SliderMark[] = [
  { value: 0, label: '0%' },
  { value: 25, label: '25%' },
  { value: 50, label: '50%' },
  { value: 75, label: '75%' },
  { value: 100, label: '100%' },
];

/** A flags value with every option in the groups set to `enabled`. */
const allOptions = (groups: StepPropertyOptionGroup[], enabled: boolean): Record<string, boolean> =>
  Object.fromEntries(
    groups.flatMap((group) => group.options.map((option) => [option.value, enabled])),
  );

const toggle = (
  id: string,
  label: string,
  value: boolean,
  extra: Partial<StepProperty> = {},
): StepProperty => ({ id, label, type: 'boolean', value, ...extra });

const ACTION_OPTIONS = [
  { value: 'flag', label: 'Flag' },
  { value: 'step_up', label: 'Step-up' },
];

/** Enforcement actions for the iGaming steps. These use `step-up`, not `step_up`. */
const ENFORCEMENT_OPTIONS = [
  { value: 'allow', label: 'Allow' },
  { value: 'flag', label: 'Flag' },
  { value: 'step-up', label: 'Step-up' },
  { value: 'block', label: 'Block' },
];

const ANTI_CHEAT_ACTION_OPTIONS = [
  { value: 'allow', label: 'Allow' },
  { value: 'flag', label: 'Flag' },
  { value: 'manual-review', label: 'Manual Review' },
  { value: 'block', label: 'Block' },
];

const escalationGroup = (groupId: string): StepPropertyGroup => ({
  groupId,
  groupName: 'Escalation',
  groupTooltip: 'Trigger an extra verification when this check trips.',
  properties: [
    {
      id: 'escalation-type',
      label: 'Escalation Type',
      type: 'select',
      value: 'none',
      options: [
        { value: 'none', label: 'None' },
        { value: 'nfc-passport', label: 'Passport NFC Scan' },
        { value: 'address-verification', label: 'Address Verification Quiz' },
      ],
    },
  ],
});

const percentSlider = (
  id: string,
  label: string,
  value: number,
  extra: Partial<StepProperty> = {},
): StepProperty => ({
  id,
  label,
  type: 'slider',
  value,
  min: 0,
  max: 100,
  step: 5,
  unit: '%',
  ...extra,
});

/** A 0-1 weight slider shown only while its signal is enabled. */
const signalWeight = (signal: string, label: string, value: number): StepProperty[] => [
  toggle(`signal-${signal}-enabled`, `Enable ${label} Signal`, true, {
    requirement: 'multi-account-enabled',
  }),
  {
    id: `signal-${signal}-weight`,
    label: `${label} Signal Weight`,
    type: 'slider',
    value,
    min: 0,
    max: 1,
    step: 0.05,
    requirement: `signal-${signal}-enabled`,
  },
];

/** Age restriction settings shared by ID verification and age estimation. */
const ageRestrictionGroup = (): StepPropertyGroup => ({
  groupId: 'age-restriction-settings',
  groupName: 'Age Restriction',
  groupTooltip: 'Set age requirements for this verification step.',
  properties: [
    {
      id: 'age-restriction-mode',
      label: 'Mode',
      type: 'select',
      value: 'slider',
      options: [
        { value: 'slider', label: 'Age range' },
        { value: 'country', label: 'Country and category rules' },
      ],
    },
    {
      id: 'minimum-age',
      label: 'Minimum Age',
      type: 'range',
      value: [18, 100],
      min: 0,
      max: 100,
      lowerLabel: 'Too young',
      upperLabel: 'Too old',
      requirement: { id: 'age-restriction-mode', equals: 'slider' },
    },
    {
      id: 'country-category-restrictions',
      label: 'Country & Category Rules',
      type: 'country-age-rules',
      value: [],
      ageCountries: AGE_RESTRICTION_COUNTRIES,
      ageCategories: AGE_RESTRICTION_CATEGORIES,
      requirement: { id: 'age-restriction-mode', equals: 'country' },
    },
  ],
});

const LOCATION_FIELD_GROUPS: StepPropertyOptionGroup[] = [
  {
    label: 'Location fields',
    options: [
      { value: 'subdivision', label: 'Subdivision' },
      { value: 'latitude', label: 'Latitude' },
      { value: 'longitude', label: 'Longitude' },
      { value: 'county_fips', label: 'County FIPS' },
      { value: 'township_range_section', label: 'Township Range Section' },
      { value: 'municipality_township', label: 'Municipality Township' },
      { value: 'census_tract', label: 'Census Tract' },
      { value: 'census_block', label: 'Census Block' },
      { value: 'tract_number', label: 'Tract Number' },
      { value: 'legal_book_page', label: 'Legal Book Page' },
      { value: 'legal_lot', label: 'Legal Lot' },
      { value: 'legal_block', label: 'Legal Block' },
      { value: 'map_reference_one', label: 'Map Reference One' },
      { value: 'map_reference_two', label: 'Map Reference Two' },
      { value: 'neighborhood_name', label: 'Neighborhood Name' },
    ],
  },
];

// ----------------------------------------------------------------------
// Default step definitions
// ----------------------------------------------------------------------

export const DEFAULT_STEPS: StepDefinition[] = [
  {
    id: 'id-verification',
    label: 'ID Verification',
    description: 'Verify government-issued identity documents',
    icon: 'solar:user-id-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'fraud-analysis-settings',
        groupName: 'Fraud Analysis',
        groupTooltip: 'Activate fraud prevention to ensure identification is authentic.',
        properties: [
          toggle('enable-fraud-analysis', 'Enable Fraud Analysis', false, {
            sublabel: 'Activate fraud prevention to ensure identification is authentic.',
          }),
        ],
      },
      {
        groupId: 'fraud-analysis-escalation',
        groupName: 'Escalation',
        groupTooltip: 'Trigger an extra verification when Fraud Analysis returns high-risk.',
        parentToggle: 'enable-fraud-analysis',
        properties: [
          {
            id: 'escalation-type',
            label: 'Escalation type',
            type: 'select',
            value: 'none',
            options: [
              { value: 'none', label: 'None' },
              { value: 'nfc-passport', label: 'Passport NFC Scan' },
              { value: 'address-verification', label: 'Address Verification' },
            ],
          },
          {
            id: 'escalation-risk-threshold',
            label: 'Trigger when risk is at or above',
            type: 'slider',
            value: 60,
            min: 0,
            max: 100,
            step: 5,
            unit: '%',
            marks: [...PERCENT_MARKS, { value: 60, label: '60%' }],
            requirement: { id: 'escalation-type', notEquals: 'none' },
          },
        ],
      },
      {
        groupId: 'id-scan-settings',
        groupName: 'Additional Required Documents',
        groupTooltip: 'Enable the requesting of additional documents.',
        properties: [
          toggle('require-secondary-id', 'Require Secondary ID', false),
          toggle('require-tertiary-id', 'Require Tertiary ID', false, {
            requirement: 'require-secondary-id',
          }),
        ],
      },
      {
        groupId: 'id-scan-face-settings',
        groupName: 'Required ID Faces',
        groupTooltip: 'Select which faces of the ID document(s) are required for verification.',
        properties: [toggle('require-front-only', 'Require Front Only', false)],
      },
      {
        groupId: 'face-scan-settings',
        groupName: 'Face Photos',
        groupTooltip: 'Specify which face photos are required.',
        properties: [toggle('face-front-photo-only', 'Front Photo Only', true)],
      },
      ageRestrictionGroup(),
      {
        groupId: 'expiry-date-settings',
        groupName: 'Minimum ID Validity',
        groupTooltip: 'Set the minimum number of days an ID must remain valid after submission.',
        properties: [
          {
            id: 'expiry-date',
            label: 'Expiry Date',
            type: 'slider',
            value: 2,
            marks: [
              { value: 0, label: 'None' },
              { value: 1, label: '30 days' },
              { value: 2, label: '60 days' },
              { value: 3, label: '180 days' },
              { value: 4, label: '1 year' },
            ],
            min: 0,
            max: 4,
            step: 1,
          },
        ],
      },
      {
        groupId: 'valid-countries-settings',
        groupName: 'Valid Countries',
        groupTooltip: 'Choose which countries are accepted for ID verification.',
        properties: [
          toggle('accept-all-countries', 'Accept All Countries', true),
          {
            id: 'valid-countries',
            label: 'Accepted Countries',
            type: 'multi-toggle',
            value: {},
            optionGroups: COUNTRY_OPTION_GROUPS,
            requirement: { id: 'accept-all-countries', equals: false },
          },
        ],
      },
      {
        groupId: 'valid-states-settings',
        groupName: 'Valid States / Provinces',
        groupTooltip: 'Choose which states and provinces ID documents are allowed from.',
        properties: [
          {
            id: 'valid-states',
            label: 'Valid States / Provinces',
            type: 'multi-toggle',
            value: allOptions(STATE_OPTION_GROUPS, true),
            optionGroups: STATE_OPTION_GROUPS,
          },
        ],
      },
      {
        groupId: 'valid-id-types-settings',
        groupName: 'Valid ID Types',
        groupTooltip: 'Choose which ID types are allowed for verification.',
        properties: [
          toggle('id-confidence-threshold-enabled', 'Enforce ID Confidence Threshold', false),
          {
            id: 'id-confidence-threshold',
            label: 'Minimum confidence',
            type: 'slider',
            value: 80,
            min: 0,
            max: 100,
            step: 5,
            unit: '%',
            marks: PERCENT_MARKS,
            requirement: 'id-confidence-threshold-enabled',
          },
          {
            id: 'valid-id-types',
            label: 'Valid ID Types',
            type: 'multi-toggle',
            value: allOptions(ID_TYPE_OPTION_GROUPS, true),
            optionGroups: ID_TYPE_OPTION_GROUPS,
          },
          {
            id: 'valid-id-types-by-country',
            label: 'Valid ID Types by Country',
            sublabel: 'Country-specific documents. None are accepted unless turned on.',
            type: 'multi-toggle',
            value: {},
            optionGroups: COUNTRY_ID_TYPE_OPTION_GROUPS,
          },
        ],
      },
      {
        groupId: 're-verification-settings',
        groupName: 'Re-verification',
        groupTooltip:
          'Let applicants approved on this workflow re-verify later without repeating ID verification.',
        properties: [
          toggle('reverify-by-attestation-enabled', 'Enable re-verification', false, {
            sublabel:
              'Applicants approved on this workflow can re-verify later by face liveness through your app.',
          }),
          {
            id: 'reverify-min-confidence',
            label: 'Minimum face-match confidence',
            type: 'slider',
            value: 95,
            min: 90,
            max: 100,
            step: 1,
            unit: '%',
            requirement: 'reverify-by-attestation-enabled',
          },
        ],
      },
      {
        groupId: 'instant-decision-settings',
        groupName: 'Instant Decision',
        groupTooltip:
          'Decide the session automatically when its last step completes: approved, rejected, or sent for manual review.',
        properties: [
          toggle('instant-decision-enabled', 'Enable Instant Decision', false),
          {
            id: 'face-match-threshold',
            label: 'Face-match threshold',
            type: 'slider',
            value: 90,
            min: 0,
            max: 100,
            step: 1,
            unit: '%',
            requirement: 'instant-decision-enabled',
          },
          {
            id: 'ocr-confidence-threshold',
            label: 'OCR confidence threshold',
            type: 'slider',
            value: 90,
            min: 0,
            max: 100,
            step: 1,
            unit: '%',
            requirement: 'instant-decision-enabled',
          },
        ],
      },
    ],
  },
  {
    id: 'face-liveness',
    label: 'Face Liveness',
    description: 'Real-time liveness detection to prevent spoofing',
    icon: 'solar:face-scan-circle-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'face-liveness-settings',
        groupName: 'Face Liveness Settings',
        groupTooltip: 'Settings for face liveness.',
        properties: [
          {
            id: 'preferred-liveness-method',
            label: 'Preferred Liveness Method',
            type: 'select',
            options: [
              { value: 'FaceMovementChallenge', label: 'Face Movement' },
              { value: 'FaceMovementAndLightChallenge', label: 'Flashing Lights' },
            ],
            value: 'FaceMovementChallenge',
          },
        ],
      },
      {
        groupId: 'face-liveness-confidence-settings',
        groupName: 'Face Liveness Confidence',
        groupTooltip: 'Settings for face liveness confidence.',
        properties: [
          {
            id: 'confidence-threshold',
            label: 'Confidence Threshold',
            type: 'slider',
            value: 70,
            min: 0,
            max: 100,
            step: 1,
            unit: '%',
          },
        ],
      },
    ],
  },
  {
    id: 'face-liveness-consent-settings',
    label: 'Face Liveness Consent',
    description: 'Collect applicant consent before face liveness',
    icon: 'solar:document-add-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'consent-steps',
        groupName: 'Step Consent',
        groupTooltip: 'Choose which steps require consent before proceeding.',
        properties: [
          toggle('face-liveness', 'Face Liveness', false, {
            sublabel: 'Prompt the applicant for consent before performing face liveness.',
          }),
          toggle('face-liveness-require-signature', 'Require Signature', false, {
            sublabel: 'Require the applicant to provide a signature along with consent.',
            requirement: 'face-liveness',
          }),
        ],
      },
    ],
  },
  {
    id: 'deepfake-detection',
    label: 'Deepfake Detection',
    description: 'Real-time detection to prevent swapping',
    icon: 'solar:shield-network-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'deepfake-detection-settings',
        groupName: 'Deepfake Detection Settings',
        groupTooltip: 'Settings for verification.',
        properties: [
          {
            id: 'mesh-visuals',
            label: 'Mesh Visuals',
            type: 'select',
            options: [
              { value: '3d-ar-mesh', label: '3D AR Mesh' },
              { value: 'no-mesh', label: 'No Mesh Visuals' },
            ],
            value: '3d-ar-mesh',
          },
          toggle('use-custom-word', 'Use Custom Challenge Word', false),
          {
            id: 'challenge-word',
            label: 'Challenge Word',
            type: 'text',
            value: '',
            maxLength: 100,
            requirement: 'use-custom-word',
          },
        ],
      },
      {
        groupId: 'deepfake-confidence-settings',
        groupName: 'Deepfake Confidence',
        groupTooltip: 'Settings for deepfake detection confidence.',
        properties: [
          {
            id: 'confidence-threshold',
            label: 'Confidence Threshold',
            type: 'slider',
            value: 70,
            min: 0,
            max: 100,
            step: 1,
            unit: '%',
          },
        ],
      },
      {
        groupId: 'background-fraud-prevention',
        groupName: 'Background Fraud Prevention',
        groupTooltip: 'Run device, camera and environment checks alongside the capture.',
        properties: [toggle('bfp-enabled', 'Enable Background Fraud Prevention', true)],
      },
      {
        groupId: 'bfp-device-integrity',
        groupName: 'Device Integrity',
        parentToggle: 'bfp-enabled',
        properties: [
          toggle('device-integrity-enabled', 'Enable Device Integrity Check', true),
          toggle('block-emulators', 'Block Emulators', true, {
            requirement: 'device-integrity-enabled',
          }),
          toggle('block-headless-browsers', 'Block Headless Browsers', true, {
            requirement: 'device-integrity-enabled',
          }),
          {
            id: 'soft-signal-sensitivity',
            label: 'Soft Signal Sensitivity',
            type: 'slider',
            value: 0.65,
            min: 0,
            max: 1,
            step: 0.05,
            requirement: 'device-integrity-enabled',
          },
        ],
      },
      {
        groupId: 'bfp-media-source',
        groupName: 'Media Source Validation',
        parentToggle: 'bfp-enabled',
        properties: [
          toggle('media-source-enabled', 'Enable Media Source Validation', true),
          toggle('block-virtual-cameras', 'Block Virtual Cameras', true, {
            requirement: 'media-source-enabled',
          }),
          toggle('enable-challenge-response', 'Enable Challenge-Response Verification', true, {
            requirement: 'media-source-enabled',
          }),
          {
            id: 'frame-timing-sensitivity',
            label: 'Frame Timing Sensitivity (ms)',
            type: 'slider',
            value: 0.3,
            min: 0.1,
            max: 2,
            step: 0.1,
            requirement: 'media-source-enabled',
          },
          {
            id: 'challenge-pass-threshold',
            label: 'Challenge Pass Threshold',
            type: 'select',
            value: '2-of-3',
            options: [
              { value: '2-of-3', label: '2 of 3' },
              { value: '3-of-3', label: '3 of 3' },
            ],
            requirement: 'media-source-enabled',
          },
        ],
      },
      {
        groupId: 'bfp-environment-analysis',
        groupName: 'Environment Analysis',
        groupTooltip: 'The three weights must total 100%.',
        parentToggle: 'bfp-enabled',
        properties: [
          toggle('environment-enabled', 'Enable Environment Analysis', true),
          {
            id: 'edge-consistency-weight',
            label: 'Edge Consistency Weight',
            type: 'slider',
            value: 40,
            min: 0,
            max: 100,
            step: 5,
            unit: '%',
            requirement: 'environment-enabled',
          },
          {
            id: 'lighting-coherence-weight',
            label: 'Lighting Coherence Weight',
            type: 'slider',
            value: 35,
            min: 0,
            max: 100,
            step: 5,
            unit: '%',
            requirement: 'environment-enabled',
          },
          {
            id: 'compression-artifact-weight',
            label: 'Compression Artifact Weight',
            type: 'slider',
            value: 25,
            min: 0,
            max: 100,
            step: 5,
            unit: '%',
            requirement: 'environment-enabled',
          },
          {
            id: 'analysis-frequency',
            label: 'Analysis Frequency',
            type: 'select',
            value: 'every-5th',
            options: [
              { value: 'every-frame', label: 'Every Frame' },
              { value: 'every-3rd', label: 'Every 3rd Frame' },
              { value: 'every-5th', label: 'Every 5th Frame' },
              { value: 'every-10th', label: 'Every 10th Frame' },
            ],
            requirement: 'environment-enabled',
          },
        ],
      },
      {
        groupId: 'bfp-verdict-thresholds',
        groupName: 'Verdict Thresholds',
        groupTooltip: 'Configure the score thresholds for automatic verdict determination.',
        parentToggle: 'bfp-enabled',
        properties: [
          {
            id: 'verdict-thresholds',
            label: 'Verdict Thresholds',
            type: 'range',
            value: [65, 78],
            min: 0,
            max: 100,
            step: 1,
            lowerLabel: 'Auto Reject',
            middleLabel: 'Manual Review',
            upperLabel: 'Auto Pass',
            lowerColor: '#EF4444',
            middleColor: '#F59E0B',
            upperColor: '#22C55E',
          },
        ],
      },
    ],
  },
  {
    id: 'address-verification',
    label: 'Address Verification',
    description: 'Verify applicant address through location-based quiz',
    icon: 'solar:map-point-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'address-verification-settings',
        groupName: 'Address Verification Settings',
        groupTooltip: 'Configure the address verification quiz options.',
        properties: [
          {
            id: 'num-questions',
            label: 'Number of Questions',
            type: 'select',
            value: '3',
            options: ['3', '4', '5', '6', '7', '8', '9', '10'].map((count) => ({
              value: count,
              label: count,
            })),
          },
        ],
      },
      {
        groupId: 'address-verification-escalation',
        groupName: 'Escalation',
        groupTooltip: 'Decide what happens when the applicant fails the quiz.',
        properties: [
          toggle('enable-address-escalation', 'Escalate to Document Upload on Failure', false),
        ],
      },
    ],
  },
  {
    id: 'phone-verification',
    label: 'Phone Verification',
    description: 'Verify identity through a spoken prompt over phone',
    icon: 'solar:phone-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'phone-verification-settings',
        groupName: 'Phone Verification Settings',
        groupTooltip: 'Configure the verification prompt.',
        properties: [
          {
            id: 'verification-prompt',
            label: 'Verification Prompt',
            type: 'text',
            maxLength: 60,
            value: 'My voice confirms my identity',
          },
        ],
      },
    ],
  },
  {
    id: 'phone-trust-check',
    label: 'Phone Trust Check',
    description: 'Checks recent SIM changes and call forwarding before a code is sent',
    icon: 'solar:shield-keyhole-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'phone-trust-check-settings',
        groupName: 'Phone Trust Check Settings',
        properties: [
          {
            id: 'phone-trust-sensitivity',
            label: 'Sensitivity',
            type: 'select',
            value: 'medium',
            options: [
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
            ],
          },
          {
            id: 'phone-trust-action',
            label: 'If it trips',
            type: 'select',
            value: 'step_up',
            options: ACTION_OPTIONS,
          },
        ],
      },
    ],
  },
  {
    id: 'carrier-age-gate',
    label: 'Carrier Age Gate',
    description: 'Asks the carrier to confirm the person is 18 or older',
    icon: 'solar:user-check-rounded-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'carrier-age-gate-settings',
        groupName: 'Carrier Age Gate Settings',
        properties: [
          // The carrier-backed gate supports age 18 only.
          { id: 'carrier-age-minimum-age', label: 'Minimum Age', type: 'hidden', value: 18 },
          {
            id: 'carrier-age-action',
            label: 'If under age',
            type: 'select',
            value: 'step_up',
            options: ACTION_OPTIONS,
          },
        ],
      },
    ],
  },
  {
    id: 'phone-ownership-match',
    label: 'Phone Ownership Match',
    description: 'Matches the applicant name against the phone subscription at the carrier',
    icon: 'solar:phone-calling-rounded-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'phone-ownership-match-settings',
        groupName: 'Phone Ownership Match Settings',
        properties: [
          {
            id: 'phone-ownership-strictness',
            label: 'Strictness',
            type: 'select',
            value: 'medium',
            options: [
              { value: 'relaxed', label: 'Relaxed' },
              { value: 'medium', label: 'Medium' },
              { value: 'strict', label: 'Strict' },
            ],
          },
          {
            id: 'phone-ownership-action',
            label: 'If it does not match',
            type: 'select',
            value: 'step_up',
            options: ACTION_OPTIONS,
          },
        ],
      },
    ],
  },
  {
    id: 'custom-prompt',
    label: 'Custom Photo',
    description: 'Request a specific photo from the applicant',
    icon: 'solar:camera-bold-duotone',
    category: 'Verify',
    propertyGroups: [
      {
        groupId: 'custom-instructions',
        groupName: 'Photo Prompts',
        groupTooltip: 'Configure the photo prompts.',
        properties: [
          {
            id: 'custom-prompts-list',
            label: 'Prompts',
            type: 'text-list',
            value: [{ text: 'Take a photo' }],
          },
        ],
      },
    ],
  },
  {
    id: 'age-estimation',
    label: 'Age Estimation',
    description: 'AI-based age verification without document upload',
    icon: 'solar:user-bold-duotone',
    category: 'Screen',
    propertyGroups: [ageRestrictionGroup()],
  },
  {
    id: 'deep-age',
    label: 'Age Verification',
    description: 'Verify age without an ID document: quiz, card check, or parental consent',
    icon: 'solar:user-check-bold-duotone',
    category: 'Screen',
    propertyGroups: [
      {
        groupId: 'deep-age-settings',
        groupName: 'Verification Method',
        groupTooltip: 'Choose how the applicant proves their age.',
        properties: [
          {
            id: 'method',
            label: 'Method',
            type: 'select',
            value: 'quiz',
            options: [
              { value: 'quiz', label: 'Knowledge Quiz' },
              { value: 'credit-card', label: 'Credit Card Check' },
              { value: 'parent-connect', label: 'Parent Connect' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pep-sanctions',
    label: 'PEP/Sanctions',
    description: 'Check against global PEP and sanctions lists',
    icon: 'solar:shield-check-bold-duotone',
    category: 'Screen',
  },
  {
    id: 'adverse-media',
    label: 'Adverse Media',
    description: 'Search for negative news and media mentions',
    icon: 'solar:document-text-bold-duotone',
    category: 'Screen',
  },
  {
    id: 'ip-jurisdiction',
    label: 'IP Jurisdiction',
    description: 'Enforce allowed jurisdictions and IP reputation rules',
    icon: 'solar:map-point-bold-duotone',
    category: 'Screen',
    propertyGroups: [
      {
        groupId: 'ip-jurisdiction-settings',
        groupName: 'IP Jurisdiction Settings',
        groupTooltip: 'List at least one allowed or blocked jurisdiction.',
        properties: [
          {
            id: 'allowed-jurisdictions',
            label: 'Allowed Jurisdictions',
            sublabel: 'Leave empty to allow everywhere that is not blocked.',
            type: 'multi-toggle',
            value: {},
            optionGroups: JURISDICTION_OPTION_GROUPS,
          },
          {
            id: 'blocked-jurisdictions',
            label: 'Blocked Jurisdictions',
            type: 'multi-toggle',
            value: {},
            optionGroups: JURISDICTION_OPTION_GROUPS,
          },
          {
            id: 'out-of-jurisdiction-action',
            label: 'Out-of-Jurisdiction Action',
            type: 'select',
            value: 'block',
            options: ENFORCEMENT_OPTIONS,
          },
          {
            id: 'datacenter-ip-action',
            label: 'Datacenter IP Action',
            type: 'select',
            value: 'flag',
            options: ENFORCEMENT_OPTIONS,
          },
          {
            id: 'trusted-ip-list',
            label: 'Trusted IPs / ASNs',
            sublabel: 'Comma-separated.',
            type: 'text',
            value: '',
          },
        ],
      },
      escalationGroup('ip-jurisdiction-escalation'),
    ],
  },
  {
    id: 'vpn-detection',
    label: 'VPN Detection',
    description: 'Detect VPNs, proxies, and Tor and act on confidence',
    icon: 'solar:shield-keyhole-bold-duotone',
    category: 'Screen',
    propertyGroups: [
      {
        groupId: 'vpn-detection-settings',
        groupName: 'VPN / Proxy / Tor Settings',
        properties: [
          toggle('vpn-enabled', 'Detect VPNs', true),
          {
            id: 'vpn-action',
            label: 'VPN Action',
            type: 'select',
            value: 'block',
            options: ENFORCEMENT_OPTIONS,
            requirement: 'vpn-enabled',
          },
          toggle('datacenter-enabled', 'Detect Datacenter Proxies', true),
          {
            id: 'datacenter-action',
            label: 'Datacenter Proxy Action',
            type: 'select',
            value: 'block',
            options: ENFORCEMENT_OPTIONS,
            requirement: 'datacenter-enabled',
          },
          toggle('tor-enabled', 'Detect Tor', true),
          {
            id: 'tor-action',
            label: 'Tor Action',
            type: 'select',
            value: 'block',
            options: ENFORCEMENT_OPTIONS,
            requirement: 'tor-enabled',
          },
          toggle('relay-enabled', 'Private Relay (iCloud)', true, {
            sublabel: 'Detect Apple iCloud Private Relay addresses as their own type.',
          }),
          {
            id: 'relay-action',
            label: 'Private Relay Action',
            type: 'select',
            value: 'flag',
            options: ENFORCEMENT_OPTIONS,
            requirement: 'relay-enabled',
          },
          percentSlider('confidence-threshold', 'Confidence Threshold', 70),
          {
            id: 'trusted-asn-list',
            label: 'Trusted ASNs',
            sublabel: 'Comma-separated.',
            type: 'text',
            value: '',
          },
          {
            id: 'trusted-ip-list',
            label: 'Trusted IPs',
            sublabel: 'Comma-separated.',
            type: 'text',
            value: '',
          },
        ],
      },
      escalationGroup('vpn-detection-escalation'),
    ],
  },
  {
    id: 'injection-detection',
    label: 'Injection Detection',
    description: 'Detect biometric and session injection attacks',
    icon: 'solar:danger-triangle-bold-duotone',
    category: 'Screen',
    propertyGroups: [
      {
        groupId: 'injection-detection-settings',
        groupName: 'Injection Detection Settings',
        properties: [
          {
            id: 'action-on-detection',
            label: 'Action on Detection',
            type: 'select',
            value: 'block',
            options: [
              { value: 'allow', label: 'Allow' },
              { value: 'flag', label: 'Flag' },
              { value: 'step-up', label: 'Step-up' },
              { value: 'rechallenge', label: 'Re-challenge' },
              { value: 'block', label: 'Block' },
            ],
          },
          {
            id: 'automation-handling',
            label: 'Automation Handling',
            type: 'select',
            value: 'block',
            options: [
              { value: 'ignore', label: 'Ignore' },
              { value: 'flag', label: 'Flag' },
              { value: 'step-up', label: 'Step-up' },
              { value: 'block', label: 'Block' },
            ],
          },
          percentSlider('confidence-threshold', 'Confidence Threshold', 70),
        ],
      },
      escalationGroup('injection-detection-escalation'),
    ],
  },
  {
    id: 'anti-cheat',
    label: 'Anti-Cheat',
    description: 'Detect multi-accounting and enforce self-exclusion',
    icon: 'solar:users-group-two-rounded-bold-duotone',
    category: 'Screen',
    propertyGroups: [
      {
        groupId: 'anti-cheat-duplicate',
        groupName: 'Duplicate Detection',
        properties: [
          toggle('duplicate-enabled', 'Enable Duplicate Detection', true),
          {
            id: 'match-threshold',
            label: 'Match Threshold',
            type: 'slider',
            value: 85,
            min: 1,
            max: 100,
            step: 1,
            unit: '%',
            requirement: 'duplicate-enabled',
          },
          {
            id: 'action-on-duplicate',
            label: 'Action on Duplicate',
            type: 'select',
            value: 'flag',
            options: ANTI_CHEAT_ACTION_OPTIONS,
            requirement: 'duplicate-enabled',
          },
        ],
      },
      {
        groupId: 'anti-cheat-self-exclusion',
        groupName: 'Self-Exclusion',
        properties: [toggle('enabled', 'Enforce Self-Exclusion', true)],
      },
      {
        groupId: 'anti-cheat-multi-accounting',
        groupName: 'Multi-Accounting (Session Linkage)',
        properties: [
          toggle('multi-account-enabled', 'Enable Multi-Accounting Detection', true),
          ...signalWeight('ip', 'IP', 0.2),
          ...signalWeight('biometric', 'Biometric', 1),
          ...signalWeight('document', 'Document Number', 0.9),
          ...signalWeight('namedob', 'Name + Date of Birth', 0.1),
          ...signalWeight('device', 'Device Fingerprint', 0.5),
          {
            id: 'link-sensitivity',
            label: 'Link Sensitivity',
            type: 'slider',
            value: 2,
            min: 1,
            max: 5,
            step: 1,
            requirement: 'multi-account-enabled',
          },
          {
            id: 'action-on-multi-account',
            label: 'Action on Linked Accounts',
            type: 'select',
            value: 'flag',
            options: ANTI_CHEAT_ACTION_OPTIONS,
            requirement: 'multi-account-enabled',
          },
        ],
      },
    ],
  },
  {
    id: 'title-search',
    label: 'Title Search',
    description: 'Property ownership and lien records lookup',
    icon: 'solar:home-bold-duotone',
    category: 'Screen',
    propertyGroups: [
      {
        groupId: 'title-search-settings',
        groupName: 'Title Search Settings',
        groupTooltip: 'Configure the title search options.',
        properties: [
          {
            id: 'title-search-country',
            label: 'Country',
            type: 'select',
            value: 'usa',
            options: [{ value: 'usa', label: 'United States of America' }],
          },
          toggle('enhanced-title-search', 'Enhanced Title Search', false),
        ],
      },
      {
        groupId: 'title-search-location-info',
        groupName: 'Detailed Location Info',
        groupTooltip: 'Select which location details to include in the title search results.',
        properties: [
          {
            id: 'location-info-fields',
            label: 'Location Information Fields',
            type: 'multi-toggle',
            value: allOptions(LOCATION_FIELD_GROUPS, true),
            optionGroups: LOCATION_FIELD_GROUPS,
          },
        ],
      },
    ],
  },
  {
    id: 'white-label',
    label: 'White Label',
    description: 'Apply white-labeling to this workflow session',
    icon: 'solar:palette-bold-duotone',
    category: 'Screen',
  },
  {
    id: 'bank-statement-upload',
    label: 'Bank Statement',
    description: 'Retrieve and analyze bank statements',
    icon: 'solar:document-text-bold-duotone',
    category: 'Docs',
    propertyGroups: [
      {
        groupId: 'bank-statement-settings',
        groupName: 'Statement Upload Settings',
        groupTooltip: 'Settings for bank statement upload step.',
        properties: [
          {
            id: 'account-type',
            label: 'Account Type',
            type: 'select',
            options: [
              { value: 'checking', label: 'Checking' },
              { value: 'savings', label: 'Savings' },
            ],
            value: 'checking',
          },
          {
            id: 'statement-period',
            label: 'Statement Period',
            type: 'select',
            options: [
              { value: '3', label: '3 Months' },
              { value: '6', label: '6 Months' },
              { value: '12', label: '12 Months' },
            ],
            value: '12',
          },
          {
            id: 'country',
            label: 'Country',
            type: 'select',
            options: [
              { value: 'canada', label: 'Canada' },
              { value: 'usa', label: 'United States of America' },
            ],
            value: 'canada',
          },
        ],
      },
      {
        groupId: 'analysis-types',
        groupName: 'Analysis Types',
        groupTooltip: 'Choose which analyses to run on the statements.',
        properties: [
          toggle('transaction-categorization', 'Transaction Categorization', false),
          toggle('net-worth-assessment', 'Net Worth Assessment', false),
          toggle('mortgage-qualification-report', 'Mortgage Qualification Report', false),
          toggle('tenant-financial-screening', 'Tenant Financial Screening', false),
          toggle('fraud-anomaly-detection', 'Fraud & Anomaly Detection', false),
        ],
      },
    ],
  },
  {
    id: 'ai-bank-statement-analysis',
    label: 'AI Bank Analysis',
    description: 'AI-powered income and spending analysis',
    icon: 'solar:chart-2-bold-duotone',
    category: 'Docs',
    coupled: true,
  },
  {
    id: 'document-upload',
    label: 'Document Upload',
    description: 'Collect and verify uploaded documents',
    icon: 'solar:upload-minimalistic-bold-duotone',
    category: 'Docs',
    propertyGroups: [
      {
        groupId: 'document-upload-instructions',
        groupName: 'Documents',
        groupTooltip: 'Configure the documents to collect.',
        properties: [
          {
            id: 'document-upload-list',
            label: 'Documents',
            type: 'doc-upload',
            value: [{ text: 'Document 1' }],
          },
          {
            id: 'minimum-optional-uploads',
            label: 'Minimum optional uploads',
            sublabel: 'How many of the optional documents the applicant must still provide.',
            type: 'number',
            value: 0,
            min: 0,
            step: 1,
          },
        ],
      },
      {
        groupId: 'document-analysis-settings',
        groupName: 'Document Analysis',
        groupTooltip: 'Check uploaded documents for signs of tampering.',
        properties: [
          toggle('enable-document-risk-analysis', 'Document Fraud Analysis', true),
          {
            id: 'document-risk-threshold',
            label: 'Fail when risk is at or above',
            type: 'slider',
            value: 50,
            min: 0,
            max: 100,
            step: 5,
            unit: '%',
            marks: PERCENT_MARKS,
            requirement: 'enable-document-risk-analysis',
          },
        ],
      },
    ],
  },
  {
    id: 'consent',
    label: 'Consent',
    description: 'Collect user consent for data processing and checks',
    icon: 'solar:check-circle-bold-duotone',
    category: 'Docs',
    propertyGroups: [
      {
        groupId: 'consent-settings',
        groupName: 'Consent Settings',
        groupTooltip: 'Configure what the user needs to consent to.',
        properties: [
          { id: 'consent-text', label: 'Consent Text', type: 'text', value: '' },
          toggle('require-signature', 'Require Signature', false),
        ],
      },
    ],
  },
  {
    id: 'e-signature',
    label: 'E-Signature',
    description: 'Collect legally binding electronic signatures with a DeepSign template',
    icon: 'solar:pen-new-square-linear',
    category: 'Docs',
    propertyGroups: [
      {
        groupId: 'e-signature-settings',
        groupName: 'Signature Template',
        groupTooltip: 'Choose the existing DeepSign template applicants will sign.',
        properties: [
          { id: 'template-id', label: 'Template ID', type: 'text', value: '', required: true },
          { id: 'template-name', label: 'Template Name', type: 'text', value: '' },
          {
            id: 'template-signer-count',
            label: 'Signer roles on the template',
            type: 'select',
            value: '1',
            options: [
              { value: '1', label: '1 (applicant only)' },
              { value: '2', label: '2 (applicant and sender)' },
            ],
          },
          toggle('include-sender-as-signer', 'Sender also signs', false, {
            sublabel: 'Required when the template has two signer roles.',
          }),
          {
            id: 'sender-role',
            label: "Sender's signer role",
            type: 'text',
            value: '',
            requirement: 'include-sender-as-signer',
          },
          toggle('allow-typed-signature', 'Allow typed signatures', true),
        ],
      },
    ],
  },
];

// ----------------------------------------------------------------------
// Default workflow templates
// ----------------------------------------------------------------------

export const DEFAULT_TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'kyc-onboarding',
    label: 'KYC Onboarding',
    description: 'Standard identity verification for customer onboarding',
    steps: ['id-verification', 'face-liveness', 'pep-sanctions', 'adverse-media'],
  },
  {
    id: 'lending',
    label: 'Lending & Financial Services',
    description: 'Comprehensive verification for lending workflows',
    steps: [
      'id-verification',
      'face-liveness',
      'bank-statement-upload',
      'ai-bank-statement-analysis',
      'pep-sanctions',
      'document-upload',
    ],
  },
  {
    id: 'age-gated',
    label: 'Age-Gated Access',
    description: 'Lightweight age verification with ID fallback',
    steps: ['age-estimation', 'face-liveness'],
  },
  {
    id: 'property',
    label: 'Property & Real Estate',
    description: 'Verification for property transactions',
    steps: ['id-verification', 'title-search', 'document-upload'],
  },
];
