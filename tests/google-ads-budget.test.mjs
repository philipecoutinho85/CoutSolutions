import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateBudget, diagnostics, scenarioValues, sensitivity, validateBudgetInputs } from '../src/tools/googleAdsBudget.ts';

const values = {
  budget: 3000,
  cpc: 10,
  conversion: 5,
  qualification: 60,
  closing: 20,
  ticket: 2000,
  margin: 50,
};

test('calculates the acquisition chain from user premises', () => {
  const result = calculateBudget(values);
  assert.equal(result.clicks, 300);
  assert.equal(result.leads, 15);
  assert.equal(result.qualified, 9);
  assert.ok(Math.abs(result.customers - 1.8) < 1e-10);
  assert.equal(result.cpl, 200);
  assert.ok(Math.abs(result.cpql - 333.3333333333333) < 1e-10);
  assert.ok(Math.abs(result.cac - 1666.6666666666667) < 1e-10);
  assert.ok(Math.abs(result.revenue - 3600) < 1e-10);
  assert.ok(Math.abs(result.contribution - 1800) < 1e-10);
});

test('zero budget is valid and produces zero volume without Infinity', () => {
  const result = calculateBudget({ ...values, budget: 0 });
  assert.equal(result.clicks, 0);
  assert.equal(result.leads, 0);
  assert.equal(result.customers, 0);
  assert.equal(result.cpl, null);
  assert.equal(result.cac, null);
});

test('validation rejects zero CPC, negatives and percentages over 100', () => {
  const zeroCpc = validateBudgetInputs({ budget: '1000', cpc: '0', conversion: '5', qualification: '50', closing: '20', ticket: '', margin: '' });
  assert.equal(zeroCpc.valid, false);
  assert.ok(zeroCpc.errors.cpc);

  const negative = validateBudgetInputs({ budget: '-1', cpc: '10', conversion: '5', qualification: '50', closing: '20', ticket: '', margin: '' });
  assert.equal(negative.valid, false);
  assert.ok(negative.errors.budget);

  const invalidPercent = validateBudgetInputs({ budget: '1000', cpc: '10', conversion: '101', qualification: '50', closing: '20', ticket: '', margin: '' });
  assert.equal(invalidPercent.valid, false);
  assert.ok(invalidPercent.errors.conversion);
});

test('optional ticket and margin can be omitted', () => {
  const result = calculateBudget({ ...values, ticket: null, margin: null });
  assert.equal(result.revenue, null);
  assert.equal(result.contribution, null);
});

test('conservative and efficient scenarios only change funnel rates', () => {
  const conservative = scenarioValues(values, 'conservative');
  const efficient = scenarioValues(values, 'efficient');
  assert.equal(conservative.budget, values.budget);
  assert.equal(efficient.cpc, values.cpc);
  assert.ok(conservative.conversion < values.conversion);
  assert.ok(efficient.closing > values.closing);
  assert.ok(calculateBudget(conservative).customers < calculateBudget(values).customers);
  assert.ok(calculateBudget(efficient).customers > calculateBudget(values).customers);
});

test('sensitivity ranks finite customer deltas', () => {
  const rows = sensitivity(values);
  assert.equal(rows.length, 5);
  assert.ok(rows.every(row => Number.isFinite(row.customers) && Number.isFinite(row.delta)));
  for (let index = 1; index < rows.length; index++) assert.ok(rows[index - 1].delta >= rows[index].delta);
});

test('diagnostics report low data volume when clicks are scarce', () => {
  const rows = diagnostics({ ...values, budget: 100, cpc: 20 });
  assert.ok(rows.some(row => row.title === 'Volume reduzido de dados'));
  assert.ok(rows.some(row => row.title === 'Principal sensibilidade da simulação'));
});
