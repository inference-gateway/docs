import { test, expect } from 'bun:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  REGION_PADDING,
  buildProviders,
  endMarker,
  extractProviderModel,
  injectRegion,
  renderAdkProviderTable,
  renderConfigSections,
  renderProvidersTable,
  renderSdksProviderList,
  renderSettingsConsts,
  renderUppercaseList,
  renderVisionList,
  startMarker,
} from './generate-provider-docs.mjs';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = dirname(SCRIPT_DIR);

const overrides = JSON.parse(readFileSync(join(SCRIPT_DIR, 'provider-overrides.json'), 'utf8'));
const schemaText = readFileSync(join(SCRIPT_DIR, '__fixtures__/openapi.sample.yaml'), 'utf8');
const providers = buildProviders(extractProviderModel(schemaText), overrides);

// Pull the inner lines of a GENERATED:<key> region out of a committed doc,
// dropping the single blank line injectRegion pads around the content.
function committedRegion(relPath, key) {
  const lines = readFileSync(join(REPO_ROOT, relPath), 'utf8').split('\n');
  const start = lines.findIndex((l) => l.includes(startMarker(key)));
  const end = lines.findIndex((l) => l.includes(endMarker(key)));
  if (start === -1 || end === -1) {
    throw new Error(`missing GENERATED:${key} markers in ${relPath}`);
  }
  return lines.slice(start + 1 + REGION_PADDING.length, end - REGION_PADDING.length);
}

test('fixture yields the full canonical provider set in schema order', () => {
  expect(providers.map((p) => p.id)).toEqual([
    'openai',
    'deepseek',
    'anthropic',
    'cohere',
    'groq',
    'cloudflare',
    'ollama_cloud',
    'ollama',
    'llamacpp',
    'google',
    'mistral',
    'minimax',
    'moonshot',
    'nvidia',
    'zai',
    'webwright',
    'greenpt',
    'martllm',
    'nexroute',
    'elevenlabs',
    'mirelo',
  ]);
});

test('providers table matches supported-providers.md', () => {
  expect(renderProvidersTable(providers)).toEqual(
    committedRegion('supported-providers.md', 'providers-table')
  );
});

test('uppercase provider list matches supported-providers.md', () => {
  expect(renderUppercaseList(providers)).toEqual(
    committedRegion('supported-providers.md', 'provider-uppercase')
  );
});

test('vision list matches supported-providers.md', () => {
  expect(renderVisionList(providers)).toEqual(
    committedRegion('supported-providers.md', 'vision-list')
  );
});

test('SDKs provider list matches sdks.md', () => {
  expect(renderSdksProviderList(providers)).toEqual(
    committedRegion('sdks.md', 'sdks-provider-list')
  );
});

test('provider settings consts match configuration.md', () => {
  expect(renderSettingsConsts(providers)).toEqual(
    committedRegion('configuration.md', 'provider-settings')
  );
});

test('provider config sections match configuration.md', () => {
  expect(renderConfigSections(providers)).toEqual(
    committedRegion('configuration.md', 'provider-config-sections')
  );
});

test('ADK provider table matches rust-adk.md', () => {
  expect(renderAdkProviderTable(providers)).toEqual(
    committedRegion('rust-adk.md', 'adk-provider-table')
  );
});

test('ADK provider table matches typescript-adk.md', () => {
  expect(renderAdkProviderTable(providers)).toEqual(
    committedRegion('typescript-adk.md', 'adk-provider-table')
  );
});

test('speech-only providers are kept out of the ADK table', () => {
  expect(providers.find((p) => p.id === 'elevenlabs').supportsChat).toBe(false);
  expect(renderAdkProviderTable(providers).join('\n')).not.toContain('elevenlabs');
});

function validDemoInputs() {
  return {
    model: {
      enumIds: ['demo'],
      configs: {
        demo: { url: 'https://api.demo.test', auth_type: 'bearer', endpoints: { chat: {} } },
      },
    },
    overrides: {
      authLabels: { bearer: 'Bearer token', none: 'None' },
      providers: { demo: { displayName: 'Demo', adkExampleModel: 'demo-model' } },
    },
  };
}

const INVALID_INPUTS = [
  [
    'a schema provider with no overrides entry',
    ({ model }) => model.enumIds.push('extra'),
    /schema defines provider\(s\) with no entry in scripts\/provider-overrides\.json: extra\./,
  ],
  [
    'an overrides entry absent from the schema enum',
    ({ overrides }) => {
      overrides.providers.ghost = {};
    },
    /provider-overrides\.json lists provider\(s\) absent from the schema enum: ghost\./,
  ],
  [
    'a provider with no schema config',
    ({ model }) => {
      model.configs.demo = null;
    },
    /Provider "demo" has no x-provider-configs entry in the schema\./,
  ],
  [
    'an auth_type with no label',
    ({ model }) => {
      model.configs.demo.auth_type = 'oauth';
    },
    /Provider "demo" has auth_type "oauth" with no label in overrides\.authLabels\./,
  ],
  [
    'a provider with no url',
    ({ model }) => {
      delete model.configs.demo.url;
    },
    /Provider "demo" is missing "url" in x-provider-configs\./,
  ],
  [
    'a vision provider with no vision string',
    ({ model }) => {
      model.configs.demo.supports_vision = true;
    },
    /Provider "demo" supports vision in the schema but has no "vision" string in overrides\./,
  ],
  [
    'a chat provider with no adkExampleModel',
    ({ overrides }) => {
      delete overrides.providers.demo.adkExampleModel;
    },
    /Provider "demo" has no "adkExampleModel" in overrides/,
  ],
  [
    'a keyless provider with no adkKeyNote',
    ({ model }) => {
      model.configs.demo.auth_type = 'none';
    },
    /Provider "demo" has auth_type "none" but no "adkKeyNote" in overrides/,
  ],
];

for (const [name, breakInputs, message] of INVALID_INPUTS) {
  test(`buildProviders rejects ${name}`, () => {
    const inputs = validDemoInputs();
    breakInputs(inputs);
    expect(() => buildProviders(inputs.model, inputs.overrides)).toThrow(message);
  });
}

test('buildProviders accepts the valid demo inputs', () => {
  const { model, overrides } = validDemoInputs();
  expect(buildProviders(model, overrides)).toEqual([
    {
      id: 'demo',
      url: 'https://api.demo.test',
      authType: 'bearer',
      authLabel: 'Bearer token',
      supportsVision: false,
      supportsChat: true,
      displayName: 'Demo',
      urlLabel: 'Demo',
      keyLabel: 'Demo',
      vision: '',
      adkExampleModel: 'demo-model',
      adkKeyNote: '',
      envUpper: 'DEMO',
      apiUrlEnvVar: 'DEMO_API_URL',
      apiKeyEnvVar: 'DEMO_API_KEY',
      constName: 'demoSettings',
    },
  ]);
});

test('injectRegion replaces the body of a single marked region', () => {
  const src = [
    'before',
    '<!-- GENERATED:x START -->',
    '',
    'old',
    '',
    '<!-- GENERATED:x END -->',
    'after',
  ].join('\n');
  const out = injectRegion(src, 'x', ['new-1', 'new-2']);
  expect(out).toBe(
    [
      'before',
      '<!-- GENERATED:x START -->',
      '',
      'new-1',
      'new-2',
      '',
      '<!-- GENERATED:x END -->',
      'after',
    ].join('\n')
  );
});

test('injectRegion rejects a file with duplicate markers (the merge trap)', () => {
  const one = ['<!-- GENERATED:x START -->', '', 'old', '', '<!-- GENERATED:x END -->'];
  const dup = [...one, ...one].join('\n');
  expect(() => injectRegion(dup, 'x', ['new'])).toThrow(/Expected exactly one GENERATED:x region/);
});

test('a schema without the Provider schema throws the locator error', () => {
  expect(() => extractProviderModel('openapi: 3.1.0\ncomponents:\n  schemas: {}')).toThrow(
    /Could not locate components.schemas.Provider/
  );
});

test('a Provider schema without x-provider-configs throws the locator error', () => {
  const schema = ['components:', '  schemas:', '    Provider:', '      enum: [zai]'].join('\n');
  expect(() => extractProviderModel(schema)).toThrow(
    /Could not locate components.schemas.Provider/
  );
});

test('a missing enum falls back to the x-provider-configs keys', () => {
  const schema = [
    'components:',
    '  schemas:',
    '    Provider:',
    '      x-provider-configs:',
    '        zai: { url: https://api.z.ai, auth_type: bearer }',
    '        openai: { url: https://api.openai.com/v1, auth_type: bearer }',
  ].join('\n');
  const model = extractProviderModel(schema);
  expect(model.enumIds).toEqual(['zai', 'openai']);
  expect(model.configs.openai.url).toBe('https://api.openai.com/v1');
});
