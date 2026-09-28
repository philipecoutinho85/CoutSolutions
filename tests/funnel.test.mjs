import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateFunnel, parseLocaleNumber, validateFunnelInputs } from '../src/tools/funnel.ts';

test('parseLocaleNumber accepts Brazilian money and decimal formats', () => {
  assert.equal(parseLocaleNumber('100.000,50'), 100000.5);
  assert.equal(parseLocaleNumber('5,25'), 5.25);
  assert.equal(parseLocaleNumber('1.000'), 1000);
  assert.equal(parseLocaleNumber(''), null);
});

test('funnel calculator plans backwards from revenue goal', () => {
  const checked = validateFunnelInputs({
    revenueGoal: '100.000',
    ticket: '5.000',
    visitorToLead: '5',
    leadToOpportunity: '20',
    opportunityToProposal: '40',
    proposalToSale: '25',
    cpl: '50',
  });
  assert.equal(checked.valid, true);
  const result = calculateFunnel(checked.values);
  assert.equal(result.sales, 20);
  assert.equal(result.proposals, 80);
  assert.equal(result.opportunities, 200);
  assert.equal(result.leads, 1000);
  assert.equal(result.visitors, 20000);
  assert.equal(result.projectedRevenue, 100000);
  assert.equal(result.estimatedSpend, 50000);
  assert.ok(Math.abs(result.overallConversion - 0.1) < 1e-9);
  assert.equal(result.leadsPerSale, 50);
  assert.equal(result.bestImpact?.key, 'visitorToLead');
  assert.ok((result.bestImpact?.reduction || 0) > 0);
});

test('funnel validation rejects invalid percentages and zero targets', () => {
  const checked = validateFunnelInputs({
    revenueGoal: '0',
    ticket: '0',
    visitorToLead: '0',
    leadToOpportunity: '101',
    opportunityToProposal: '-1',
    proposalToSale: '',
    cpl: '-10',
  });
  assert.equal(checked.valid, false);
  assert.ok(checked.errors.revenueGoal);
  assert.ok(checked.errors.ticket);
  assert.ok(checked.errors.visitorToLead);
  assert.ok(checked.errors.leadToOpportunity);
  assert.ok(checked.errors.opportunityToProposal);
  assert.ok(checked.errors.proposalToSale);
  assert.ok(checked.errors.cpl);
});


const scenario = (changes = {}) => ({
  revenueGoal: '100000', ticket: '5000', visitorToLead: '5',
  leadToOpportunity: '20', opportunityToProposal: '40', proposalToSale: '25', cpl: '', ...changes,
});

test('optional CPL, minimum currency values and 100% rates remain valid', () => {
  const checked = validateFunnelInputs(scenario({ revenueGoal: '0,01', ticket: '0,01', visitorToLead: '100', leadToOpportunity: '100', opportunityToProposal: '100', proposalToSale: '100' }));
  assert.equal(checked.valid, true);
  const result = calculateFunnel(checked.values);
  assert.equal(result.sales, 1);
  assert.equal(result.visitors, 1);
  assert.equal(result.estimatedSpend, null);
  assert.ok(result.impacts.every(impact => impact.reduction === 0 && impact.improvedRate === 100));
  assert.equal(calculateFunnel(validateFunnelInputs(scenario({ cpl: '0' })).values).estimatedSpend, 0);
});

test('low rates and large, safely representable volumes preserve reverse calculation', () => {
  const checked = validateFunnelInputs(scenario({ revenueGoal: '1000000000', ticket: '10000', visitorToLead: '0,01' }));
  assert.equal(checked.valid, true);
  const result = calculateFunnel(checked.values);
  assert.equal(result.sales, 100000);
  assert.equal(result.visitors, 50000000000);
  assert.ok(Number.isSafeInteger(result.visitors));
});

test('rejects scenarios beyond exact whole-number precision instead of displaying misleading volumes', () => {
  assert.equal(validateFunnelInputs(scenario({ revenueGoal: '999999999999999999999999', ticket: '0,01', visitorToLead: '0,000000000000000000001' })).valid, false);
  assert.equal(validateFunnelInputs(scenario({ cpl: '999999999999999999999999' })).valid, false);
});

test('empty form and invalid optional CPL fail validation without a projection', () => {
  const empty = Object.fromEntries(Object.keys(scenario()).map(key => [key, '']));
  assert.equal(Object.keys(validateFunnelInputs(empty).errors).length, 6);
  assert.ok(validateFunnelInputs(scenario({ cpl: 'inválido' })).errors.cpl);
});
