import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateFunnel, parseLocaleNumber, validateFunnelInputs } from '../src/tools/funnel.ts';
import { funnelUi } from './helpers/funnel-ui-harness.mjs';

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

test('editing any of the seven fields removes the hypothetical-example notice', () => {
  for (const field of Object.keys(scenario())) {
    const ui = funnelUi();
    const notice = () => ui.find(node => node.props?.className === 'funnel-example-status').props.children;
    ui.act(() => ui.button('Preencher exemplo').props.onClick());
    assert.ok(notice(), `example notice should be present before editing ${field}`);
    ui.act(() => ui.input(field).props.onChange({ target: { value: '10' } }));
    assert.equal(notice(), false, `example notice should disappear after editing ${field}`);
    assert.equal(ui.input(field).props.value, '10');
  }
});

test('invalid hidden CPL opens its disclosure before receiving focus and exposes the error', () => {
  const ui = funnelUi();
  ui.act(() => ui.button('Preencher exemplo').props.onClick());
  ui.act(() => ui.input('cpl').props.onChange({ target: { value: '-5' } }));
  ui.cplDetails.open = false;
  ui.submit();
  assert.equal(ui.cplDetails.open, true);
  assert.equal(ui.focused.at(-1), 'funnel-cpl');
  assert.equal(ui.input('cpl').props['aria-invalid'], true);
  assert.match(ui.input('cpl').props['aria-describedby'], /funnel-cpl-error/);
  assert.ok(ui.find(node => node.props?.id === 'funnel-cpl-error').props.children);
  assert.ok(!ui.events.includes('tool_calculate'));
});

test('a CPL error reveals optional fields but retains first-error focus when required data is missing', () => {
  const ui = funnelUi();
  ui.act(() => ui.input('cpl').props.onChange({ target: { value: '-5' } }));
  ui.submit();
  assert.equal(ui.cplDetails.open, true);
  assert.equal(ui.focused.at(-1), 'funnel-revenueGoal');
  assert.ok(!ui.events.includes('tool_calculate'));
});

test('field help is exclusive, toggles closed and closes with Escape', () => {
  const ui = funnelUi();
  const helps = () => ui.nodes().filter(node => node.props?.className === 'funnel-field-help');
  const openCount = () => helps().filter(node => node.props.open).length;
  const toggle = index => ui.act(() => {
    const summary = ui.nodes(helps()[index]).find(node => node.type === 'summary');
    assert.equal(typeof summary.props.onClick, 'function');
    let prevented = false;
    summary.props.onClick({ preventDefault() { prevented = true; } });
    assert.equal(prevented, true, 'state owns disclosure opening instead of competing with native toggling');
  });
  toggle(0);
  assert.equal(openCount(), 1);
  toggle(1);
  assert.equal(helps()[0].props.open, false);
  assert.equal(helps()[1].props.open, true);
  assert.equal(openCount(), 1);
  toggle(1);
  assert.equal(openCount(), 0);
  toggle(6);
  ui.act(() => helps()[6].props.onKeyDown({ key: 'Escape' }));
  assert.equal(openCount(), 0);
});

test('correcting CPL allows calculation; clearing removes results, examples and open help', () => {
  const ui = funnelUi();
  ui.act(() => ui.button('Preencher exemplo').props.onClick());
  ui.act(() => ui.input('cpl').props.onChange({ target: { value: '-1' } }));
  ui.submit();
  ui.act(() => ui.input('cpl').props.onChange({ target: { value: '50' } }));
  assert.equal(ui.input('cpl').props['aria-invalid'], false);
  ui.submit();
  assert.ok(ui.events.includes('tool_calculate'));
  assert.ok(ui.nodes().some(node => node.props?.className === 'funnel-summary'));
  ui.act(() => ui.find(node => node.type === 'summary' && node.props['aria-label'] === 'Ajuda: Meta de receita').props.onClick({ preventDefault() {} }));
  assert.ok(ui.nodes().some(node => node.props?.className === 'funnel-field-help' && node.props.open));
  ui.act(() => ui.button('Limpar dados').props.onClick());
  assert.ok(Object.keys(scenario()).every(key => ui.input(key).props.value === ''));
  assert.ok(!ui.nodes().some(node => node.props?.className === 'funnel-summary'));
  assert.equal(ui.find(node => node.props?.className === 'funnel-example-status').props.children, false);
  assert.ok(!ui.nodes().some(node => node.props?.className === 'funnel-field-help' && node.props.open));
  assert.equal(ui.focused.at(-1), 'funnel-revenueGoal');
});
