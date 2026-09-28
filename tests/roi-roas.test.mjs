import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateRoiRoas, parseLocaleNumber, validateRoiRoasInputs } from '../src/tools/roi-roas.ts';

test('parse locale numbers for ROI/ROAS', () => {
  assert.equal(parseLocaleNumber('5.000,50'), 5000.5);
  assert.equal(parseLocaleNumber('5.000'), 5000);
  assert.equal(parseLocaleNumber('40,5'), 40.5);
  assert.equal(parseLocaleNumber(''), null);
});

test('ROI/ROAS core calculation with margin and other costs', () => {
  const values = { adSpend: 5000, revenue: 20000, otherCosts: 1000, margin: 40, conversions: 25 };
  const result = calculateRoiRoas(values);
  assert.equal(result.totalInvestment, 6000);
  assert.equal(result.roas, 4);
  assert.equal(result.roasPercent, 400);
  assert.ok(Math.abs(result.simpleRoi - 233.3333333333) < 0.0001);
  assert.equal(result.contribution, 8000);
  assert.equal(result.contributionProfit, 2000);
  assert.ok(Math.abs(result.contributionRoi - 33.3333333333) < 0.0001);
  assert.equal(result.breakEvenRoas, 3);
  assert.equal(result.mediaCpa, 200);
  assert.equal(result.totalCostPerConversion, 240);
  assert.equal(result.ticket, 800);
});

test('ROI/ROAS validation rejects invalid required and optional values', () => {
  const valid = validateRoiRoasInputs({ adSpend: '5.000', revenue: '20.000', otherCosts: '', margin: '', conversions: '' });
  assert.equal(valid.valid, true);
  assert.equal(valid.values.margin, null);
  assert.equal(valid.values.otherCosts, 0);

  const invalid = validateRoiRoasInputs({ adSpend: '0', revenue: '-1', otherCosts: '-10', margin: '101', conversions: '1,5' });
  assert.equal(invalid.valid, false);
  for (const key of ['adSpend', 'revenue', 'otherCosts', 'margin', 'conversions']) assert.ok(invalid.errors[key]);
});
