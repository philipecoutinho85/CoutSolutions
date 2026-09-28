import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveToolRoute } from '../src/tools/resolveToolRoute.ts';

const cases = [
  ['/ferramentas', { calculator: false, funnel: false, roiRoas: false, utm: false }],
  ['/ferramentas/calculadora-cac', { calculator: true, funnel: false, roiRoas: false, utm: false }],
  ['/ferramentas/calculadora-funil-de-vendas', { calculator: false, funnel: true, roiRoas: false, utm: false }],
  ['/ferramentas/calculadora-roi-roas', { calculator: false, funnel: false, roiRoas: true, utm: false }],
  ['/ferramentas/gerador-utm', { calculator: false, funnel: false, roiRoas: false, utm: true }],
];

for (const [path, expected] of cases) {
  test(`resolves client tool route ${path}`, () => {
    assert.deepEqual(resolveToolRoute(path), expected);
    assert.deepEqual(resolveToolRoute(path + (path === '/' ? '' : '/')), expected);
  });
}
