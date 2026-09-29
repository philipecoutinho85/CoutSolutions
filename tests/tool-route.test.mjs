import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveToolRoute } from '../src/tools/resolveToolRoute.ts';

const cases = [
  ['/ferramentas', { calculator: false, funnel: false, roiRoas: false, utm: false, insideSales: false }],
  ['/ferramentas/calculadora-cac', { calculator: true, funnel: false, roiRoas: false, utm: false, insideSales: false }],
  ['/ferramentas/calculadora-funil-de-vendas', { calculator: false, funnel: true, roiRoas: false, utm: false, insideSales: false }],
  ['/ferramentas/calculadora-roi-roas', { calculator: false, funnel: false, roiRoas: true, utm: false, insideSales: false }],
  ['/ferramentas/gerador-utm', { calculator: false, funnel: false, roiRoas: false, utm: true, insideSales: false }],
  ['/ferramentas/simulador-inside-sales', { calculator: false, funnel: false, roiRoas: false, utm: false, insideSales: true }],
];

for (const [path, expected] of cases) {
  test(`resolves client tool route ${path}`, () => {
    assert.deepEqual(resolveToolRoute(path), expected);
    assert.deepEqual(resolveToolRoute(path + (path === '/' ? '' : '/')), expected);
  });
}
