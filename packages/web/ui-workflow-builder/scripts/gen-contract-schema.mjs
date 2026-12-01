// Extracts the Create Workflow request schema from the deepidv OpenAPI specification into
// the JSON fixture the contract tests validate against.
//
// Usage (from this package), with `js-yaml` available to Node:
//   node scripts/gen-contract-schema.mjs <path-to-deepidv-open-api> [git-ref]
// The ref defaults to origin/main. Format the result with prettier.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const [, , openApiRepo, ref = 'origin/main'] = process.argv;
if (!openApiRepo) throw new Error('usage: gen-contract-schema.mjs <deepidv-open-api> [git-ref]');
const git = (...args) =>
  execFileSync('git', ['-C', openApiRepo, ...args], { maxBuffer: 64 * 1024 * 1024 }).toString();
const commit = git('rev-parse', ref).trim();
const spec = yaml.load(git('show', `${ref}:infrastructure/ec2/open-api/openapi.yaml`));
const outFile = fileURLToPath(
  new URL('../src/__tests__/fixtures/create-workflow-request.schema.json', import.meta.url),
);
const pick = ['CreateWorkflowRequest', 'WorkflowFailureSettingsRequest'];
const schemas = Object.fromEntries(pick.map((name) => [name, spec.components.schemas[name]]));
for (const name of pick) if (!schemas[name]) throw new Error(`missing schema ${name}`);
writeFileSync(
  outFile,
  JSON.stringify(
    {
      $comment:
        'GENERATED from deepidv-open-api infrastructure/ec2/open-api/openapi.yaml. Regenerate when the Create Workflow contract changes; do not edit by hand.',
      source: { repository: 'Deep-Identity-Inc/deepidv-open-api', ref, commit },
      components: { schemas },
    },
    null,
    2,
  ) + '\n',
);
console.log(
  schemas.CreateWorkflowRequest.properties.steps.items.oneOf
    .map((s) => s.properties.id.enum[0])
    .join(' '),
);
