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
