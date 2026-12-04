// Per-step conversion between the builder's settings groups and the API's flat
// snake_case `config`. Each codec mirrors the matching `build*DbConfig` /
// `flatten*DbConfig` pair in deepidv-open-api (src/config/workflow-step-config).

import type { CountryAgeRule, DocumentExtraction, DocumentUploadItem } from '../types.js';
import type { WorkflowStepApiId, WorkflowStepConfig } from './types.js';

// ----------------------------------------------------------------------
// Reader / writer over a step's settings
// ----------------------------------------------------------------------

/** Reads one setting's value from a builder step. */
export interface StepReader {
  get(groupId: string, propId: string): unknown;
}

/** Writes one setting's value into a builder step. */
export interface StepWriter {
  set(groupId: string, propId: string, value: unknown): void;
}

/** A problem with one key of a step's API config. */
export interface ConfigProblem {
  path: string;
  message: string;
}

/** Converts one step between the builder's shape and the API's. */
export interface StepCodec {
  apiId: WorkflowStepApiId;
  /** The builder's kebab-case step id. */
  builderId: string;
  toConfig(read: StepReader): WorkflowStepConfig;
  fromConfig(config: WorkflowStepConfig, write: StepWriter): void;
  /** Rules the API enforces on this step's config beyond its types. */
  check?(config: WorkflowStepConfig): ConfigProblem[];
}

// ----------------------------------------------------------------------
// Field tables
// ----------------------------------------------------------------------

type FieldKind = 'bool' | 'int' | 'num' | 'str' | 'flags';
type Field = readonly [key: string, groupId: string, propId: string, kind: FieldKind];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toNumber = (value: unknown): number | undefined => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
};

const toFlags = (value: unknown): Record<string, boolean> | undefined => {
  if (!isRecord(value)) return undefined;
  const flags: Record<string, boolean> = {};
  for (const [key, flag] of Object.entries(value)) {
    if (typeof flag === 'boolean') flags[key] = flag;
  }
  return flags;
};

function coerce(value: unknown, kind: FieldKind): unknown {
  switch (kind) {
    case 'bool':
      return typeof value === 'boolean' ? value : undefined;
    case 'int': {
      const parsed = toNumber(value);
      return parsed === undefined ? undefined : Math.round(parsed);
    }
    case 'num':
      return toNumber(value);
    case 'str':
      return typeof value === 'string' ? value : undefined;
    case 'flags':
      return toFlags(value);
  }
}

function copyOut(read: StepReader, fields: readonly Field[], into: WorkflowStepConfig): void {
  for (const [key, groupId, propId, kind] of fields) {
    const value = coerce(read.get(groupId, propId), kind);
    if (value !== undefined) into[key] = value;
  }
}

function copyIn(config: WorkflowStepConfig, write: StepWriter, fields: readonly Field[]): void {
  for (const [key, groupId, propId, kind] of fields) {
    const value = coerce(config[key], kind);
    if (value !== undefined) write.set(groupId, propId, value);
  }
}

/** A codec whose settings map one-to-one onto API keys. */
function plain(apiId: WorkflowStepApiId, builderId: string, fields: readonly Field[]): StepCodec {
  return {
    apiId,
    builderId,
    toConfig(read) {
      const config: WorkflowStepConfig = {};
      copyOut(read, fields, config);
      return config;
    },
    fromConfig(config, write) {
      copyIn(config, write, fields);
    },
  };
}

// ----------------------------------------------------------------------
// Age restriction (shared by ID verification and age estimation)
// ----------------------------------------------------------------------

const AGE_GROUP = 'age-restriction-settings';

function toCountryRules(value: unknown): CountryAgeRule[] {
  if (!Array.isArray(value)) return [];
  const rules: CountryAgeRule[] = [];
  for (const candidate of value) {
    if (!isRecord(candidate) || typeof candidate.country !== 'string') continue;
    const categories: CountryAgeRule['categories'] = [];
    if (Array.isArray(candidate.categories)) {
      for (const category of candidate.categories) {
        if (!isRecord(category)) continue;
        const minimumAge = toNumber(category.minimumAge);
        if (
          typeof category.id === 'string' &&
          typeof category.label === 'string' &&
          minimumAge !== undefined
        ) {
          categories.push({
            id: category.id,
            label: category.label,
            minimumAge: Math.round(minimumAge),
          });
        }
      }
    }
    rules.push({ country: candidate.country, categories });
  }
  return rules;
}

function ageOut(read: StepReader, into: WorkflowStepConfig): void {
  const mode = read.get(AGE_GROUP, 'age-restriction-mode') === 'country' ? 'country' : 'slider';
  into.age_restriction_mode = mode;
  if (mode === 'country') {
    into.country_category_restrictions = toCountryRules(
      read.get(AGE_GROUP, 'country-category-restrictions'),
    );
    return;
  }
  const range = read.get(AGE_GROUP, 'minimum-age');
  if (Array.isArray(range)) {
    const lower = toNumber(range[0]);
    const upper = toNumber(range[1]);
    if (lower !== undefined) into.minimum_age = Math.round(lower);
    if (upper !== undefined) into.maximum_age = Math.round(upper);
  }
}

function ageIn(config: WorkflowStepConfig, write: StepWriter): void {
  const mode = config.age_restriction_mode;
  if (mode === 'slider' || mode === 'country') write.set(AGE_GROUP, 'age-restriction-mode', mode);
  const lower = toNumber(config.minimum_age);
  const upper = toNumber(config.maximum_age);
  if (lower !== undefined || upper !== undefined) {
    write.set(AGE_GROUP, 'minimum-age', [lower ?? 18, upper ?? 100]);
  }
  if (Array.isArray(config.country_category_restrictions)) {
    write.set(
      AGE_GROUP,
      'country-category-restrictions',
      toCountryRules(config.country_category_restrictions),
    );
  }
}

function checkAge(config: WorkflowStepConfig): ConfigProblem[] {
  const problems: ConfigProblem[] = [];
  for (const key of ['minimum_age', 'maximum_age'] as const) {
    const age = config[key];
    if (typeof age === 'number' && (age < 0 || age > 100)) {
      problems.push({ path: key, message: 'Ages must be between 0 and 100.' });
    }
  }
  return problems;
}

// ----------------------------------------------------------------------
// ID verification
// ----------------------------------------------------------------------

const ID_FIELDS: readonly Field[] = [
  ['enable_fraud_analysis', 'fraud-analysis-settings', 'enable-fraud-analysis', 'bool'],
  ['require_secondary_id', 'id-scan-settings', 'require-secondary-id', 'bool'],
  ['require_front_only', 'id-scan-face-settings', 'require-front-only', 'bool'],
  ['face_front_photo_only', 'face-scan-settings', 'face-front-photo-only', 'bool'],
  ['expiry_date_years', 'expiry-date-settings', 'expiry-date', 'int'],
  ['accept_all_countries', 'valid-countries-settings', 'accept-all-countries', 'bool'],
  ['valid_states', 'valid-states-settings', 'valid-states', 'flags'],
  [
    'id_confidence_threshold_enabled',
    'valid-id-types-settings',
    'id-confidence-threshold-enabled',
    'bool',
  ],
  ['valid_id_types', 'valid-id-types-settings', 'valid-id-types', 'flags'],
  ['valid_id_types_by_country', 'valid-id-types-settings', 'valid-id-types-by-country', 'flags'],
  [
    'reverify_by_attestation_enabled',
    're-verification-settings',
    'reverify-by-attestation-enabled',
    'bool',
  ],
];

const ID_TERTIARY: Field = [
  'require_tertiary_id',
  'id-scan-settings',
  'require-tertiary-id',
  'bool',
];
const ID_ESCALATION_THRESHOLD: Field = [
  'escalation_risk_threshold',
  'fraud-analysis-escalation',
  'escalation-risk-threshold',
  'int',
];
const ID_COUNTRIES: Field = [
  'valid_countries',
  'valid-countries-settings',
  'valid-countries',
  'flags',
];
const ID_CONFIDENCE: Field = [
  'id_confidence_threshold',
  'valid-id-types-settings',
  'id-confidence-threshold',
  'int',
];
const ID_REVERIFY_CONFIDENCE: Field = [
  'reverify_min_confidence',
  're-verification-settings',
  'reverify-min-confidence',
  'num',
];

const ID_INSTANT_DECISION: readonly Field[] = [
  [
    'instant_decision_face_match_threshold',
    'instant-decision-settings',
    'face-match-threshold',
    'int',
  ],
  [
    'instant_decision_ocr_confidence_threshold',
    'instant-decision-settings',
    'ocr-confidence-threshold',
    'int',
  ],
];

const ESCALATION_TYPES = ['none', 'nfc-passport', 'address-verification'];

const idVerification: StepCodec = {
  apiId: 'ID_VERIFICATION',
  builderId: 'id-verification',
  toConfig(read) {
    const config: WorkflowStepConfig = {};
    copyOut(read, ID_FIELDS, config);
    ageOut(read, config);

    // The API ignores a tertiary ID unless a secondary one is required.
    config.require_tertiary_id =
      config.require_secondary_id === true &&
      read.get('id-scan-settings', 'require-tertiary-id') === true;

    // Escalation is only valid while fraud analysis is on.
    if (config.enable_fraud_analysis === true) {
      const type = read.get('fraud-analysis-escalation', 'escalation-type');
      config.escalation_type =
        typeof type === 'string' && ESCALATION_TYPES.includes(type) ? type : 'none';
      if (config.escalation_type !== 'none') copyOut(read, [ID_ESCALATION_THRESHOLD], config);
    }
    if (config.accept_all_countries === false) copyOut(read, [ID_COUNTRIES], config);
    if (config.id_confidence_threshold_enabled === true) copyOut(read, [ID_CONFIDENCE], config);
    if (config.reverify_by_attestation_enabled === true) {
      copyOut(read, [ID_REVERIFY_CONFIDENCE], config);
    }
    // Sent only when on: the API leaves workflows that never use instant decision
    // in their original stored shape.
    if (read.get('instant-decision-settings', 'instant-decision-enabled') === true) {
      config.instant_decision_enabled = true;
      copyOut(read, ID_INSTANT_DECISION, config);
    }
    return config;
  },
  fromConfig(config, write) {
    copyIn(config, write, [
      ...ID_FIELDS,
      ID_TERTIARY,
      ID_ESCALATION_THRESHOLD,
      ID_COUNTRIES,
      ID_CONFIDENCE,
      ID_REVERIFY_CONFIDENCE,
      ...ID_INSTANT_DECISION,
      ['instant_decision_enabled', 'instant-decision-settings', 'instant-decision-enabled', 'bool'],
    ]);
    ageIn(config, write);
    const type = config.escalation_type;
    if (typeof type === 'string' && ESCALATION_TYPES.includes(type)) {
      write.set('fraud-analysis-escalation', 'escalation-type', type);
    }
  },
  check(config) {
    const problems = checkAge(config);
    const expiry = config.expiry_date_years;
    if (typeof expiry === 'number' && (expiry < 0 || expiry > 4)) {
      problems.push({
        path: 'expiry_date_years',
        message: 'Minimum ID validity must be one of the five listed options.',
      });
    }
    const confidence = config.reverify_min_confidence;
    if (typeof confidence === 'number' && (confidence < 90 || confidence > 100)) {
      problems.push({
        path: 'reverify_min_confidence',
        message: 'Re-verification confidence must be between 90 and 100.',
      });
    }
    return problems;
  },
};

// ----------------------------------------------------------------------
// Age estimation
// ----------------------------------------------------------------------

const ageEstimation: StepCodec = {
  apiId: 'AGE_ESTIMATION',
  builderId: 'age-estimation',
  toConfig(read) {
    const config: WorkflowStepConfig = {};
    ageOut(read, config);
    return config;
  },
  fromConfig: ageIn,
  check: checkAge,
};

// ----------------------------------------------------------------------
// Face liveness consent
// ----------------------------------------------------------------------

const faceLivenessConsent: StepCodec = {
  apiId: 'FACE_LIVENESS_CONSENT_SETTINGS',
  builderId: 'face-liveness-consent-settings',
  toConfig(read) {
    const faceLiveness = read.get('consent-steps', 'face-liveness') === true;
    return {
      face_liveness: faceLiveness,
      // The API rejects a signature requirement without face-liveness consent.
      require_signature:
        faceLiveness && read.get('consent-steps', 'face-liveness-require-signature') === true,
    };
  },
  fromConfig(config, write) {
    copyIn(config, write, [
      ['face_liveness', 'consent-steps', 'face-liveness', 'bool'],
      ['require_signature', 'consent-steps', 'face-liveness-require-signature', 'bool'],
    ]);
  },
};

// ----------------------------------------------------------------------
// Deepfake detection
// ----------------------------------------------------------------------

const DEEPFAKE_FIELDS: readonly Field[] = [
  ['mesh_visuals', 'deepfake-detection-settings', 'mesh-visuals', 'str'],
  ['use_custom_word', 'deepfake-detection-settings', 'use-custom-word', 'bool'],
  ['confidence_threshold', 'deepfake-confidence-settings', 'confidence-threshold', 'num'],
  ['bfp_enabled', 'background-fraud-prevention', 'bfp-enabled', 'bool'],
  ['device_integrity_enabled', 'bfp-device-integrity', 'device-integrity-enabled', 'bool'],
  ['block_emulators', 'bfp-device-integrity', 'block-emulators', 'bool'],
  ['block_headless_browsers', 'bfp-device-integrity', 'block-headless-browsers', 'bool'],
  ['soft_signal_sensitivity', 'bfp-device-integrity', 'soft-signal-sensitivity', 'num'],
  ['media_source_enabled', 'bfp-media-source', 'media-source-enabled', 'bool'],
  ['block_virtual_cameras', 'bfp-media-source', 'block-virtual-cameras', 'bool'],
  ['enable_challenge_response', 'bfp-media-source', 'enable-challenge-response', 'bool'],
  ['frame_timing_sensitivity', 'bfp-media-source', 'frame-timing-sensitivity', 'num'],
  ['challenge_pass_threshold', 'bfp-media-source', 'challenge-pass-threshold', 'str'],
  ['environment_enabled', 'bfp-environment-analysis', 'environment-enabled', 'bool'],
  ['edge_consistency_weight', 'bfp-environment-analysis', 'edge-consistency-weight', 'num'],
  ['lighting_coherence_weight', 'bfp-environment-analysis', 'lighting-coherence-weight', 'num'],
  ['compression_artifact_weight', 'bfp-environment-analysis', 'compression-artifact-weight', 'num'],
  ['analysis_frequency', 'bfp-environment-analysis', 'analysis-frequency', 'str'],
];
const DEEPFAKE_WORD: Field = [
  'challenge_word',
  'deepfake-detection-settings',
  'challenge-word',
  'str',
];

const toThresholds = (value: unknown): [number, number] | undefined => {
  if (!Array.isArray(value)) return undefined;
  const lower = toNumber(value[0]);
  const upper = toNumber(value[1]);
  return lower === undefined || upper === undefined ? undefined : [lower, upper];
};

const deepfakeDetection: StepCodec = {
  apiId: 'DEEPFAKE_DETECTION',
  builderId: 'deepfake-detection',
  toConfig(read) {
    const config: WorkflowStepConfig = {};
    copyOut(read, DEEPFAKE_FIELDS, config);
    if (config.use_custom_word === true) copyOut(read, [DEEPFAKE_WORD], config);
    const thresholds = toThresholds(read.get('bfp-verdict-thresholds', 'verdict-thresholds'));
    if (thresholds) config.verdict_thresholds = thresholds;
    return config;
  },
  fromConfig(config, write) {
    copyIn(config, write, [...DEEPFAKE_FIELDS, DEEPFAKE_WORD]);
    const thresholds = toThresholds(config.verdict_thresholds);
    if (thresholds) write.set('bfp-verdict-thresholds', 'verdict-thresholds', thresholds);
  },
  check(config) {
    const problems: ConfigProblem[] = [];
    const word = typeof config.challenge_word === 'string' ? config.challenge_word : '';
    if (config.use_custom_word === true && word.trim() === '') {
      problems.push({
        path: 'challenge_word',
        message: 'Enter a challenge word, or turn off the custom challenge word.',
      });
    }
    if (word.length > 100) {
      problems.push({
        path: 'challenge_word',
        message: 'The challenge word can be at most 100 characters.',
      });
    }
    const weights = [
      config.edge_consistency_weight,
      config.lighting_coherence_weight,
      config.compression_artifact_weight,
    ];
    if (weights.every((weight): weight is number => typeof weight === 'number')) {
      const total = weights.reduce((sum, weight) => sum + weight, 0);
      if (total !== 100) {
        problems.push({
          path: 'edge_consistency_weight',
          message: `Environment analysis weights must total 100% (currently ${String(total)}%).`,
        });
      }
    }
    const thresholds = toThresholds(config.verdict_thresholds);
    if (thresholds && thresholds[0] > thresholds[1]) {
      problems.push({
        path: 'verdict_thresholds',
        message: 'The lower verdict threshold cannot be above the upper one.',
      });
    }
    return problems;
  },
};

// ----------------------------------------------------------------------
// Address verification
// ----------------------------------------------------------------------

const addressVerification: StepCodec = {
  apiId: 'ADDRESS_VERIFICATION',
  builderId: 'address-verification',
  toConfig(read) {
    const config: WorkflowStepConfig = {};
    // The select stores the count as a string; the API takes an integer.
    copyOut(
      read,
      [
        ['num_questions', 'address-verification-settings', 'num-questions', 'int'],
        [
          'enable_address_escalation',
          'address-verification-escalation',
          'enable-address-escalation',
          'bool',
        ],
      ],
      config,
    );
    return config;
  },
  fromConfig(config, write) {
    const questions = toNumber(config.num_questions);
    if (questions !== undefined) {
      write.set('address-verification-settings', 'num-questions', String(Math.round(questions)));
    }
    copyIn(config, write, [
      [
        'enable_address_escalation',
        'address-verification-escalation',
        'enable-address-escalation',
        'bool',
      ],
    ]);
  },
  check(config) {
    const questions = config.num_questions;
    return typeof questions === 'number' && (questions < 3 || questions > 10)
      ? [{ path: 'num_questions', message: 'Choose between 3 and 10 questions.' }]
      : [];
  },
};

// ----------------------------------------------------------------------
// Bank statement upload
// ----------------------------------------------------------------------

const ANALYSIS_TYPES: readonly (readonly [key: string, propId: string])[] = [
  ['transaction_categorization', 'transaction-categorization'],
  ['net_worth_assessment', 'net-worth-assessment'],
  ['mortgage_qualification_report', 'mortgage-qualification-report'],
  ['tenant_financial_screening', 'tenant-financial-screening'],
  ['fraud_anomaly_detection', 'fraud-anomaly-detection'],
];

const BANK_FIELDS: readonly Field[] = [
  ['account_type', 'bank-statement-settings', 'account-type', 'str'],
  ['statement_period', 'bank-statement-settings', 'statement-period', 'str'],
  ['country', 'bank-statement-settings', 'country', 'str'],
];

const bankStatementUpload: StepCodec = {
  apiId: 'BANK_STATEMENT_UPLOAD',
  builderId: 'bank-statement-upload',
  toConfig(read) {
    const config: WorkflowStepConfig = {};
    copyOut(read, BANK_FIELDS, config);
    const analysis: Record<string, boolean> = {};
    for (const [key, propId] of ANALYSIS_TYPES) {
      const value = read.get('analysis-types', propId);
      if (typeof value === 'boolean') analysis[key] = value;
    }
    if (Object.keys(analysis).length > 0) config.analysis_types = analysis;
    return config;
  },
  fromConfig(config, write) {
    copyIn(config, write, BANK_FIELDS);
    const analysis = toFlags(config.analysis_types) ?? {};
    for (const [key, propId] of ANALYSIS_TYPES) {
      const value = analysis[key];
      if (value !== undefined) write.set('analysis-types', propId, value);
    }
  },
};

// ----------------------------------------------------------------------
// Document upload
// ----------------------------------------------------------------------

const DOC_GROUP = 'document-upload-instructions';
const DOC_ID_PATTERN = /^[A-Za-z0-9_-]+$/;
const EXTRACTION_PARAMETER_PATTERN = /^[A-Za-z0-9_]+$/;

/** Upload slots the API reserves for other steps; a document may not use them. */
const RESERVED_UPLOAD_SLOTS = new Set([
  'id_front',
  'id_back',
  'secondary_id_front',
  'secondary_id_back',
  'tertiary_id_front',
  'tertiary_id_back',
  'selfie_front',
  'selfie_left',
  'selfie_right',
  'faceliveness',
  'faceliveness_preview_clip',
  'consent_consentsignature',
  'faceliveness_consentsignature',
]);

const toExtractions = (value: unknown): DocumentExtraction[] => {
  if (!Array.isArray(value)) return [];
  const extractions: DocumentExtraction[] = [];
  for (const candidate of value) {
    if (
      isRecord(candidate) &&
      typeof candidate.prompt === 'string' &&
      typeof candidate.parameter === 'string'
    ) {
      extractions.push({ prompt: candidate.prompt, parameter: candidate.parameter });
    }
  }
  return extractions;
};

const toDocumentItems = (value: unknown): DocumentUploadItem[] => {
  if (!Array.isArray(value)) return [];
  const items: DocumentUploadItem[] = [];
  for (const candidate of value) {
    if (!isRecord(candidate)) continue;
    const extractions = toExtractions(candidate.extractions);
    items.push({
      text: typeof candidate.text === 'string' ? candidate.text : '',
      ...(typeof candidate.id === 'string' && candidate.id.trim() !== ''
        ? { id: candidate.id.trim() }
        : {}),
      ...(candidate.optional === true ? { optional: true } : {}),
      ...(extractions.length > 0 ? { extractions } : {}),
    });
  }
  return items;
};

/**
 * Returns the upload slot id for each document. Documents without an explicit id
 * get the first free `documentN`, so ids stay unique whichever ones are set by hand.
 */
export function resolveDocumentIds(items: readonly DocumentUploadItem[]): string[] {
  const taken = new Set(items.map((item) => item.id?.trim() ?? '').filter((id) => id !== ''));
  let next = 1;
  return items.map((item) => {
    const explicit = item.id?.trim() ?? '';
    if (explicit !== '') return explicit;
    while (taken.has(`document${String(next)}`)) next += 1;
    const id = `document${String(next)}`;
    taken.add(id);
    return id;
  });
}

const documentUpload: StepCodec = {
  apiId: 'DOCUMENT_UPLOAD',
  builderId: 'document-upload',
  toConfig(read) {
    const items = toDocumentItems(read.get(DOC_GROUP, 'document-upload-list'));
    const ids = resolveDocumentIds(items);
    const config: WorkflowStepConfig = {
      documents: items.map((item, index) => ({
        id: ids[index],
        description: item.text.trim(),
        ...(item.optional ? { optional: true } : {}),
        ...(item.extractions && item.extractions.length > 0
          ? {
              extractions: item.extractions.map((extraction) => ({
                prompt: extraction.prompt.trim(),
                parameter: extraction.parameter.trim(),
              })),
            }
          : {}),
      })),
    };
    copyOut(
      read,
      [
        ['minimum_optional_uploads', DOC_GROUP, 'minimum-optional-uploads', 'int'],
        [
          'enable_document_risk_analysis',
          'document-analysis-settings',
          'enable-document-risk-analysis',
          'bool',
        ],
      ],
      config,
    );
    if (config.enable_document_risk_analysis === true) {
      copyOut(
        read,
        [
          [
            'document_risk_threshold',
            'document-analysis-settings',
            'document-risk-threshold',
            'int',
          ],
        ],
        config,
      );
    }
    return config;
  },
  fromConfig(config, write) {
    if (Array.isArray(config.documents)) {
      const items: DocumentUploadItem[] = [];
      for (const document of config.documents) {
        if (!isRecord(document)) continue;
        const extractions = toExtractions(document.extractions);
        items.push({
          text: typeof document.description === 'string' ? document.description : '',
          ...(typeof document.id === 'string' ? { id: document.id } : {}),
          ...(document.optional === true ? { optional: true } : {}),
          ...(extractions.length > 0 ? { extractions } : {}),
        });
      }
      if (items.length > 0) write.set(DOC_GROUP, 'document-upload-list', items);
    }
    copyIn(config, write, [
      ['minimum_optional_uploads', DOC_GROUP, 'minimum-optional-uploads', 'int'],
      [
        'enable_document_risk_analysis',
        'document-analysis-settings',
        'enable-document-risk-analysis',
        'bool',
      ],
      ['document_risk_threshold', 'document-analysis-settings', 'document-risk-threshold', 'int'],
    ]);
  },
  check(config) {
    const problems: ConfigProblem[] = [];
    const documents = Array.isArray(config.documents)
      ? config.documents.filter((document): document is Record<string, unknown> =>
          isRecord(document),
        )
      : [];
    if (documents.length === 0) {
      return [{ path: 'documents', message: 'Add at least one document to collect.' }];
    }
    const ids = documents.map((document) => (typeof document.id === 'string' ? document.id : ''));
    if (documents.some((document) => document.description === '')) {
      problems.push({ path: 'documents', message: 'Every document needs a description.' });
    }
    if (ids.some((id) => !DOC_ID_PATTERN.test(id))) {
      problems.push({
        path: 'documents',
        message: 'Document ids may only contain letters, digits, hyphens and underscores.',
      });
    }
    if (new Set(ids).size !== ids.length) {
      problems.push({ path: 'documents', message: 'Document ids must be unique.' });
    }
    const reserved = ids.find((id) => {
      const lower = id.toLowerCase();
      return RESERVED_UPLOAD_SLOTS.has(lower) || lower.startsWith('custom-prompts-list_');
    });
    if (reserved !== undefined) {
      problems.push({
        path: 'documents',
        message: `"${reserved}" is reserved for another upload and cannot be a document id.`,
      });
    }
    const extractions = documents.flatMap((document) => toExtractions(document.extractions));
    if (extractions.some((extraction) => extraction.prompt === '')) {
      problems.push({ path: 'documents', message: 'Every extraction needs a prompt.' });
    }
    if (
      extractions.some((extraction) => !EXTRACTION_PARAMETER_PATTERN.test(extraction.parameter))
    ) {
      problems.push({
        path: 'documents',
        message: 'Extraction parameters may only contain letters, digits and underscores.',
      });
    }
    const parameters = extractions.map((extraction) => extraction.parameter);
    if (new Set(parameters).size !== parameters.length) {
      problems.push({ path: 'documents', message: 'Extraction parameters must be unique.' });
    }
    const optionalCount = documents.filter((document) => document.optional === true).length;
    const minimumOptional = config.minimum_optional_uploads;
    if (typeof minimumOptional === 'number') {
      if (minimumOptional < 0) {
        problems.push({
          path: 'minimum_optional_uploads',
          message: 'Minimum optional uploads cannot be negative.',
        });
      } else if (minimumOptional > optionalCount) {
        problems.push({
          path: 'minimum_optional_uploads',
          message: `Minimum optional uploads (${String(minimumOptional)}) cannot exceed the number of optional documents (${String(optionalCount)}).`,
        });
      }
    }
    return problems;
  },
};

// ----------------------------------------------------------------------
// Custom prompt
// ----------------------------------------------------------------------

const toPrompts = (value: unknown): { text: string }[] => {
  if (!Array.isArray(value)) return [];
  const prompts: { text: string }[] = [];
  for (const candidate of value) {
    if (isRecord(candidate) && typeof candidate.text === 'string') {
      prompts.push({ text: candidate.text });
    }
  }
  return prompts;
};

const customPrompt: StepCodec = {
  apiId: 'CUSTOM_PROMPT',
  builderId: 'custom-prompt',
  toConfig(read) {
    return { prompts: toPrompts(read.get('custom-instructions', 'custom-prompts-list')) };
  },
  fromConfig(config, write) {
    const prompts = toPrompts(config.prompts);
    if (prompts.length > 0) write.set('custom-instructions', 'custom-prompts-list', prompts);
  },
  check(config) {
    return toPrompts(config.prompts).length === 0
      ? [{ path: 'prompts', message: 'Add at least one prompt.' }]
      : [];
  },
};

// ----------------------------------------------------------------------
// Title search
// ----------------------------------------------------------------------

const titleSearch: StepCodec = {
  apiId: 'TITLE_SEARCH',
  builderId: 'title-search',
  toConfig(read) {
    const config: WorkflowStepConfig = {};
    copyOut(
      read,
      [
        ['country', 'title-search-settings', 'title-search-country', 'str'],
        ['enhanced_title_search', 'title-search-settings', 'enhanced-title-search', 'bool'],
        ['location_info_fields', 'title-search-location-info', 'location-info-fields', 'flags'],
      ],
      config,
    );
    return config;
  },
  fromConfig(config, write) {
    copyIn(config, write, [
      ['country', 'title-search-settings', 'title-search-country', 'str'],
      ['enhanced_title_search', 'title-search-settings', 'enhanced-title-search', 'bool'],
      ['location_info_fields', 'title-search-location-info', 'location-info-fields', 'flags'],
    ]);
  },
};

// ----------------------------------------------------------------------
// Phone verification
// ----------------------------------------------------------------------

const PHONE_PROMPT_MAX_LENGTH = 60;

const phoneVerification: StepCodec = {
  apiId: 'PHONE_VERIFICATION',
  builderId: 'phone-verification',
  toConfig(read) {
    const prompt = read.get('phone-verification-settings', 'verification-prompt');
    // A blank prompt is rejected; leaving it out makes the API use its default.
    return typeof prompt === 'string' && prompt.trim() !== ''
      ? { verification_prompt: prompt.trim() }
      : {};
  },
  fromConfig(config, write) {
    copyIn(config, write, [
      ['verification_prompt', 'phone-verification-settings', 'verification-prompt', 'str'],
    ]);
  },
  check(config) {
    const prompt = config.verification_prompt;
    return typeof prompt === 'string' && prompt.length > PHONE_PROMPT_MAX_LENGTH
      ? [
          {
            path: 'verification_prompt',
            message: `The verification prompt can be at most ${String(PHONE_PROMPT_MAX_LENGTH)} characters.`,
          },
        ]
      : [];
  },
};

// ----------------------------------------------------------------------
// E-signature
// ----------------------------------------------------------------------

const ESIGN_GROUP = 'e-signature-settings';

const eSignature: StepCodec = {
  apiId: 'E_SIGNATURE',
  builderId: 'e-signature',
  toConfig(read) {
    const text = (propId: string): string => {
      const value = read.get(ESIGN_GROUP, propId);
      return typeof value === 'string' ? value.trim() : '';
    };
    const includeSender = read.get(ESIGN_GROUP, 'include-sender-as-signer') === true;
    const config: WorkflowStepConfig = {
      template_id: text('template-id'),
      template_signer_count: toNumber(read.get(ESIGN_GROUP, 'template-signer-count')) ?? 1,
      include_sender_as_signer: includeSender,
      allow_typed_signature: read.get(ESIGN_GROUP, 'allow-typed-signature') !== false,
    };
    if (text('template-name') !== '') config.template_name = text('template-name');
    if (includeSender && text('sender-role') !== '') config.sender_role = text('sender-role');
    return config;
  },
  fromConfig(config, write) {
    copyIn(config, write, [
      ['template_id', ESIGN_GROUP, 'template-id', 'str'],
      ['template_name', ESIGN_GROUP, 'template-name', 'str'],
      ['include_sender_as_signer', ESIGN_GROUP, 'include-sender-as-signer', 'bool'],
      ['sender_role', ESIGN_GROUP, 'sender-role', 'str'],
      ['allow_typed_signature', ESIGN_GROUP, 'allow-typed-signature', 'bool'],
    ]);
    const count = toNumber(config.template_signer_count);
    if (count !== undefined) write.set(ESIGN_GROUP, 'template-signer-count', String(count));
  },
  check(config) {
    const problems: ConfigProblem[] = [];
    if (config.template_id === '') {
      problems.push({ path: 'template_id', message: 'Enter the DeepSign template id.' });
    }
    const count = config.template_signer_count;
    const includesSender = config.include_sender_as_signer === true;
    if (count !== 1 && count !== 2) {
      problems.push({
        path: 'template_signer_count',
        message: 'The template must have one or two signer roles.',
      });
    }
    if (count === 1 && includesSender) {
      problems.push({
        path: 'include_sender_as_signer',
        message: 'The sender can only sign when the template has two signer roles.',
      });
    }
    if (count === 2 && !includesSender) {
      problems.push({
        path: 'include_sender_as_signer',
        message: 'A template with two signer roles must include the sender as a signer.',
      });
    }
    if (count === 2 && includesSender && typeof config.sender_role !== 'string') {
      problems.push({
        path: 'sender_role',
        message: "Enter the sender's signer role.",
      });
    }
    return problems;
  },
};

// ----------------------------------------------------------------------
// iGaming: IP jurisdiction, VPN detection, injection detection, anti-cheat
// ----------------------------------------------------------------------

/** The option keys that are switched on, in the order they are stored. */
const toList = (value: unknown): string[] =>
  Object.entries(toFlags(value) ?? {})
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

const fromList = (value: unknown): Record<string, boolean> | undefined => {
  if (!Array.isArray(value)) return undefined;
  const flags: Record<string, boolean> = {};
  for (const item of value) {
    if (typeof item === 'string') flags[item] = true;
  }
  return flags;
};

/** The API takes a comma-separated string or an array; the builder edits a string. */
const textListIn = (value: unknown): string | undefined => {
  if (typeof value === 'string') return value;
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string').join(',')
    : undefined;
};

/** Copies a free-text list, leaving it out when blank. */
function copyTextList(
  read: StepReader,
  into: WorkflowStepConfig,
  key: string,
  groupId: string,
  propId: string,
): void {
  const value = read.get(groupId, propId);
  if (typeof value === 'string' && value.trim() !== '') into[key] = value.trim();
}

const IP_GROUP = 'ip-jurisdiction-settings';
const IP_FIELDS: readonly Field[] = [
  ['out_of_jurisdiction_action', IP_GROUP, 'out-of-jurisdiction-action', 'str'],
  ['datacenter_ip_action', IP_GROUP, 'datacenter-ip-action', 'str'],
  ['escalation_type', 'ip-jurisdiction-escalation', 'escalation-type', 'str'],
];

const ipJurisdiction: StepCodec = {
  apiId: 'IP_JURISDICTION',
  builderId: 'ip-jurisdiction',
  toConfig(read) {
    const config: WorkflowStepConfig = {
      allowed_jurisdictions: toList(read.get(IP_GROUP, 'allowed-jurisdictions')),
      blocked_jurisdictions: toList(read.get(IP_GROUP, 'blocked-jurisdictions')),
    };
    copyOut(read, IP_FIELDS, config);
    copyTextList(read, config, 'trusted_ip_list', IP_GROUP, 'trusted-ip-list');
    return config;
  },
  fromConfig(config, write) {
    copyIn(config, write, IP_FIELDS);
    const allowed = fromList(config.allowed_jurisdictions);
    const blocked = fromList(config.blocked_jurisdictions);
    const trusted = textListIn(config.trusted_ip_list);
    if (allowed) write.set(IP_GROUP, 'allowed-jurisdictions', allowed);
    if (blocked) write.set(IP_GROUP, 'blocked-jurisdictions', blocked);
    if (trusted !== undefined) write.set(IP_GROUP, 'trusted-ip-list', trusted);
  },
  check(config) {
    const count = (value: unknown): number => (Array.isArray(value) ? value.length : 0);
    return count(config.allowed_jurisdictions) + count(config.blocked_jurisdictions) === 0
      ? [
          {
            path: 'allowed_jurisdictions',
            message: 'List at least one allowed or blocked jurisdiction.',
          },
        ]
      : [];
  },
};

const VPN_GROUP = 'vpn-detection-settings';
const VPN_FIELDS: readonly Field[] = [
  ['vpn_enabled', VPN_GROUP, 'vpn-enabled', 'bool'],
  ['vpn_action', VPN_GROUP, 'vpn-action', 'str'],
  ['datacenter_enabled', VPN_GROUP, 'datacenter-enabled', 'bool'],
  ['datacenter_action', VPN_GROUP, 'datacenter-action', 'str'],
  ['tor_enabled', VPN_GROUP, 'tor-enabled', 'bool'],
  ['tor_action', VPN_GROUP, 'tor-action', 'str'],
  ['relay_enabled', VPN_GROUP, 'relay-enabled', 'bool'],
  ['relay_action', VPN_GROUP, 'relay-action', 'str'],
  ['confidence_threshold', VPN_GROUP, 'confidence-threshold', 'int'],
  ['escalation_type', 'vpn-detection-escalation', 'escalation-type', 'str'],
];

const vpnDetection: StepCodec = {
  apiId: 'VPN_DETECTION',
  builderId: 'vpn-detection',
  toConfig(read) {
    const config: WorkflowStepConfig = {};
    copyOut(read, VPN_FIELDS, config);
    copyTextList(read, config, 'trusted_ip_list', VPN_GROUP, 'trusted-ip-list');
    copyTextList(read, config, 'trusted_asn_list', VPN_GROUP, 'trusted-asn-list');
    return config;
  },
  fromConfig(config, write) {
    copyIn(config, write, VPN_FIELDS);
    const ips = textListIn(config.trusted_ip_list);
    const asns = textListIn(config.trusted_asn_list);
    if (ips !== undefined) write.set(VPN_GROUP, 'trusted-ip-list', ips);
    if (asns !== undefined) write.set(VPN_GROUP, 'trusted-asn-list', asns);
  },
};

const ANTI_CHEAT_LINK = 'anti-cheat-multi-accounting';
const ANTI_CHEAT_FIELDS: readonly Field[] = [
  ['duplicate_enabled', 'anti-cheat-duplicate', 'duplicate-enabled', 'bool'],
  ['match_threshold', 'anti-cheat-duplicate', 'match-threshold', 'int'],
  ['action_on_duplicate', 'anti-cheat-duplicate', 'action-on-duplicate', 'str'],
  ['multi_account_enabled', ANTI_CHEAT_LINK, 'multi-account-enabled', 'bool'],
  ['signal_ip_enabled', ANTI_CHEAT_LINK, 'signal-ip-enabled', 'bool'],
  ['signal_ip_weight', ANTI_CHEAT_LINK, 'signal-ip-weight', 'num'],
  ['signal_biometric_enabled', ANTI_CHEAT_LINK, 'signal-biometric-enabled', 'bool'],
  ['signal_biometric_weight', ANTI_CHEAT_LINK, 'signal-biometric-weight', 'num'],
  ['signal_document_enabled', ANTI_CHEAT_LINK, 'signal-document-enabled', 'bool'],
  ['signal_document_weight', ANTI_CHEAT_LINK, 'signal-document-weight', 'num'],
  ['signal_namedob_enabled', ANTI_CHEAT_LINK, 'signal-namedob-enabled', 'bool'],
  ['signal_namedob_weight', ANTI_CHEAT_LINK, 'signal-namedob-weight', 'num'],
  ['signal_device_enabled', ANTI_CHEAT_LINK, 'signal-device-enabled', 'bool'],
  ['signal_device_weight', ANTI_CHEAT_LINK, 'signal-device-weight', 'num'],
  ['link_sensitivity', ANTI_CHEAT_LINK, 'link-sensitivity', 'int'],
  ['action_on_multi_account', ANTI_CHEAT_LINK, 'action-on-multi-account', 'str'],
  ['self_exclusion_enabled', 'anti-cheat-self-exclusion', 'enabled', 'bool'],
];

// ----------------------------------------------------------------------
// Registry
// ----------------------------------------------------------------------

/** One codec for every step the public Create Workflow API accepts. */
export const STEP_CODECS: readonly StepCodec[] = [
  idVerification,
  plain('FACE_LIVENESS', 'face-liveness', [
    ['preferred_liveness_method', 'face-liveness-settings', 'preferred-liveness-method', 'str'],
    ['confidence_threshold', 'face-liveness-confidence-settings', 'confidence-threshold', 'int'],
  ]),
  faceLivenessConsent,
  ageEstimation,
  deepfakeDetection,
  plain('DEEP_AGE', 'deep-age', [['method', 'deep-age-settings', 'method', 'str']]),
  addressVerification,
  titleSearch,
  plain('PEP_SANCTIONS', 'pep-sanctions', []),
  plain('ADVERSE_MEDIA', 'adverse-media', []),
  ipJurisdiction,
  vpnDetection,
  plain('INJECTION_DETECTION', 'injection-detection', [
    ['action_on_detection', 'injection-detection-settings', 'action-on-detection', 'str'],
    ['automation_handling', 'injection-detection-settings', 'automation-handling', 'str'],
    ['confidence_threshold', 'injection-detection-settings', 'confidence-threshold', 'int'],
    ['escalation_type', 'injection-detection-escalation', 'escalation-type', 'str'],
  ]),
  plain('ANTI_CHEAT', 'anti-cheat', ANTI_CHEAT_FIELDS),
  customPrompt,
  plain('CONSENT', 'consent', [
    ['consent_text', 'consent-settings', 'consent-text', 'str'],
    ['require_signature', 'consent-settings', 'require-signature', 'bool'],
  ]),
  bankStatementUpload,
  plain('AI_BANK_STATEMENT_ANALYSIS', 'ai-bank-statement-analysis', []),
  documentUpload,
  plain('WHITE_LABEL', 'white-label', []),
  plain('PHONE_TRUST_CHECK', 'phone-trust-check', [
    ['sensitivity', 'phone-trust-check-settings', 'phone-trust-sensitivity', 'str'],
    ['action_on_trip', 'phone-trust-check-settings', 'phone-trust-action', 'str'],
  ]),
  plain('CARRIER_AGE_GATE', 'carrier-age-gate', [
    ['minimum_age', 'carrier-age-gate-settings', 'carrier-age-minimum-age', 'int'],
    ['action_on_trip', 'carrier-age-gate-settings', 'carrier-age-action', 'str'],
  ]),
  plain('PHONE_OWNERSHIP_MATCH', 'phone-ownership-match', [
    ['strictness', 'phone-ownership-match-settings', 'phone-ownership-strictness', 'str'],
    ['action_on_trip', 'phone-ownership-match-settings', 'phone-ownership-action', 'str'],
  ]),
  phoneVerification,
  eSignature,
];

const CODEC_BY_BUILDER_ID = new Map(STEP_CODECS.map((codec) => [codec.builderId, codec]));
const CODEC_BY_API_ID = new Map<string, StepCodec>(
  STEP_CODECS.map((codec) => [codec.apiId, codec]),
);

/** Finds the codec for a builder step id such as `id-verification`. */
export function getCodecByBuilderId(builderId: string): StepCodec | undefined {
  return CODEC_BY_BUILDER_ID.get(builderId);
}

/** Finds the codec for an API step id such as `ID_VERIFICATION`. */
export function getCodecByApiId(apiId: string): StepCodec | undefined {
  return CODEC_BY_API_ID.get(apiId);
}
