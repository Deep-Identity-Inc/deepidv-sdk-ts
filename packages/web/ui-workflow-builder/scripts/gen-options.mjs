// Generates src/data/options.ts from the deepidv-backoffice workflow builder data, so the
// option keys the builder stores stay identical to the ones the backoffice and API use.
//
// Usage (from this package):
//   node scripts/gen-options.mjs <path-to-deepidv-backoffice>/src
// then format the result with prettier.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [, , backofficeSrc] = process.argv;
if (!backofficeSrc) throw new Error('usage: gen-options.mjs <deepidv-backoffice>/src');
const outFile = fileURLToPath(new URL('../src/data/options.ts', import.meta.url));
const commit = execFileSync('git', ['-C', backofficeSrc, 'rev-parse', '--short', 'HEAD'])
  .toString()
  .trim();
const constants = readFileSync(`${backofficeSrc}/utils/constants.js`, 'utf8');

/** Returns the JS literal that starts at the first `[` or `{` after `marker`. */
function literalAfter(source, marker, from = 0) {
  const at = source.indexOf(marker, from);
  if (at < 0) throw new Error(`marker not found: ${marker}`);
  let i = at + marker.length;
  while (source[i] !== '[' && source[i] !== '{') i++;
  const open = source[i];
  const close = open === '[' ? ']' : '}';
  let depth = 0;
  let quote = null;
  for (let j = i; j < source.length; j++) {
    const ch = source[j];
    if (quote) {
      if (ch === '\\') j++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') quote = ch;
    else if (ch === '/' && source[j + 1] === '/') j = source.indexOf('\n', j);
    else if (ch === open) depth++;
    else if (ch === close && --depth === 0) return source.slice(i, j + 1);
  }
  throw new Error(`unterminated literal after ${marker}`);
}
const evalLiteral = (text) => new Function(`return (${text});`)();

const ageData = evalLiteral(literalAfter(constants, 'export const AGE_RESTRICTION_COUNTRY_DATA ='));
const ageCategories = evalLiteral(
  literalAfter(constants, 'export const AGE_RESTRICTION_CATEGORIES ='),
);
const idStepAt = constants.indexOf("id: 'valid-countries'");
const countries = evalLiteral(literalAfter(constants, 'countries:', idStepAt));
const statesAt = constants.indexOf("id: 'valid-states'");
const states = evalLiteral(literalAfter(constants, 'options:', statesAt));

const { VALID_ID_TYPES_OPTIONS } = await import(
  pathToFileURL(`${backofficeSrc}/utils/valid-id-types.js`).href
);
const { COUNTRY_ID_TYPES_OPTIONS } = await import(
  pathToFileURL(`${backofficeSrc}/utils/country-id-types.js`).href
);

// jurisdictions.js imports './countries' without an extension, which Node cannot resolve,
// so both files are copied aside with the import rewritten.
const scratch = mkdtempSync(join(tmpdir(), 'deepidv-options-'));
copyFileSync(`${backofficeSrc}/assets/data/countries.js`, join(scratch, 'countries.mjs'));
writeFileSync(
  join(scratch, 'jurisdictions.mjs'),
  readFileSync(`${backofficeSrc}/assets/data/jurisdictions.js`, 'utf8').replace(
    "'./countries'",
    "'./countries.mjs'",
  ),
);
const { jurisdictions } = await import(pathToFileURL(join(scratch, 'jurisdictions.mjs')).href);
const jurisdictionGroups = [];
for (const j of jurisdictions) {
  let group = jurisdictionGroups.find((g) => g.label === j.group);
  if (!group) jurisdictionGroups.push((group = { label: j.group, options: [] }));
  group.options.push({ value: j.code, label: j.label });
}

const groups = (list) =>
  list.map((g) => ({
    label: g.category,
    options: g.categoryOptions.map((o) => ({ value: o.id, label: o.name })),
  }));

const countryIdGroups = COUNTRY_ID_TYPES_OPTIONS.map((g) => ({
  label: g.category,
  options: g.countries.flatMap((c) =>
    c.idTypes.map((t) => ({ value: t.id, label: `${c.name}: ${t.name}` })),
  ),
}));

const resolveMinAge = (raw) => {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === 'object') return Math.min(raw.beer, raw.spirits);
  return raw;
};
const ageCountries = ageData.map((c) => ({
  country: c.country,
  ages: Object.fromEntries(ageCategories.map((cat) => [cat.id, resolveMinAge(c[cat.dataKey])])),
}));

const j = (v) => JSON.stringify(v, null, 2);
const out = `// GENERATED from deepidv-backoffice (src/utils/constants.js, valid-id-types.js,
// country-id-types.js, src/assets/data/jurisdictions.js) at commit ${commit}. Regenerate rather than editing by hand, so the
// option keys stay identical to the ones the backoffice builder stores.

import type { AgeRestrictionCategory, AgeRestrictionCountry, StepPropertyOptionGroup } from '../types.js';

/** Countries accepted by ID verification, grouped by continent. Keys are ISO 3166-1 alpha-2. */
export const COUNTRY_OPTION_GROUPS: StepPropertyOptionGroup[] = ${j(groups(countries))};

/** Canadian provinces and US states an ID may be issued by. */
export const STATE_OPTION_GROUPS: StepPropertyOptionGroup[] = ${j(groups(states))};

/** Continent-level ID document types. All are accepted by default. */
export const ID_TYPE_OPTION_GROUPS: StepPropertyOptionGroup[] = ${j(groups(VALID_ID_TYPES_OPTIONS))};

/** Country-specific ID documents. None are accepted by default. */
export const COUNTRY_ID_TYPE_OPTION_GROUPS: StepPropertyOptionGroup[] = ${j(countryIdGroups)};

/**
 * Jurisdictions for IP rules: countries as ISO 3166-1 alpha-2 (\`US\`) and subdivisions
 * as ISO 3166-2 (\`US-NJ\`).
 */
export const JURISDICTION_OPTION_GROUPS: StepPropertyOptionGroup[] = ${j(jurisdictionGroups)};

/** Categories a country age rule can apply to. */
export const AGE_RESTRICTION_CATEGORIES: AgeRestrictionCategory[] = ${j(ageCategories.map((c) => ({ id: c.id, label: c.label })))};

/** Legal minimum age per country and category. \`null\` means the category is prohibited there. */
export const AGE_RESTRICTION_COUNTRIES: AgeRestrictionCountry[] = ${j(ageCountries)};
`;
writeFileSync(outFile, out);
const count = (gs) => gs.reduce((n, g) => n + g.options.length, 0);
console.log({
  countries: count(groups(countries)),
  states: count(groups(states)),
  idTypes: count(groups(VALID_ID_TYPES_OPTIONS)),
  countryIdTypes: count(countryIdGroups),
  ageCountries: ageCountries.length,
  ageCategories: ageCategories.length,
  jurisdictions: count(jurisdictionGroups),
  jurisdictionGroups: jurisdictionGroups.map((g) => `${g.label}:${g.options.length}`).join(', '),
});
