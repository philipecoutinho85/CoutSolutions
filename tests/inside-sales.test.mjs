import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  analyzeSalesMessage,
  applySalesDeltas,
  buildSalesDebrief,
  classifySalesMessage,
  emptyProspectState,
  emptySalesScores,
  insideSalesScenarios,
  overallSalesScore,
} from '../src/tools/inside-sales.ts';
import { evaluateGuidedConstruction, guidedStudyModules } from '../src/tools/inside-sales-study.ts';
import {
  applyGuidedDelta,
  guidedResult,
  guidedSalesScenarios,
  initialGuidedPulse,
} from '../src/tools/inside-sales-guided.ts';

const scenario = insideSalesScenarios.find(item => item.id === 'concorrente');
if (!scenario) throw new Error('Scenario not found');

test('Inside Sales simulator rewards open discovery and listening', () => {
  const scores = emptySalesScores();
  const analysis = analyzeSalesMessage({
    text: 'Entendo. Como esse processo funciona hoje e onde vocês sentem mais dificuldade?',
    turn: 0,
    scenario,
    difficulty: 'normal',
    scores,
  });
  assert.ok(analysis.deltas.discovery > 0);
  assert.ok(analysis.deltas.listening > 0);
  assert.ok(analysis.signals.includes('pergunta aberta'));
});

test('Inside Sales simulator penalizes early pressure', () => {
  const analysis = analyzeSalesMessage({
    text: 'Garanto o resultado. Podemos agendar uma reunião e decidir agora?',
    turn: 0,
    scenario,
    difficulty: 'desafiador',
    scores: emptySalesScores(),
  });
  assert.ok(analysis.deltas.objection < 0);
  assert.ok(analysis.critical);
});

test('Inside Sales score caps dimensions and produces a debrief', () => {
  const boosted = applySalesDeltas(emptySalesScores(), {
    discovery: 140,
    listening: 80,
    qualification: 70,
    value: 65,
    objection: 50,
    nextStep: 40,
  });
  assert.equal(boosted.discovery, 100);
  assert.ok(overallSalesScore(boosted) > 0);
  const debrief = buildSalesDebrief(boosted, emptyProspectState(scenario));
  assert.equal(debrief.strongest, 'discovery');
});

test('Classifier distinguishes leading questions from contextual discovery', () => {
  const weak = classifySalesMessage('Você concorda que isso prejudica muito as vendas, certo?', 1, emptyProspectState(scenario));
  const strong = classifySalesMessage('Você mencionou queda de previsibilidade. Quando isso acontece, qual etapa mais afeta o fechamento?', 1, emptyProspectState(scenario));
  assert.equal(weak.leading, true);
  assert.ok(strong.qualityScore > weak.qualityScore);
});

test('Guided study validates a contextual discovery construction', () => {
  const module = guidedStudyModules.find(item => item.id === 'discovery');
  if (!module) throw new Error('Study module not found');
  const result = evaluateGuidedConstruction(module, 'Quando esses leads chegam sem contexto, onde o processo costuma quebrar e qual impacto isso gera no fechamento?');
  assert.equal(result.passed, true);
});

test('Decision Sprint exposes eight scenarios and five decisions per scenario', () => {
  assert.equal(guidedSalesScenarios.length, 8);
  for (const item of guidedSalesScenarios) {
    assert.equal(item.rounds.length, 5);
    for (const round of item.rounds) assert.equal(round.choices.length, 3);
  }
});

test('Consultative choice improves pulse while risky choice increases resistance', () => {
  const guidedScenario = guidedSalesScenarios.find(item => item.id === 'concorrente');
  if (!guidedScenario) throw new Error('Guided scenario not found');
  const firstRound = guidedScenario.rounds[0];
  const consultative = firstRound.choices.find(item => item.label === 'Consultiva');
  const risky = firstRound.choices.find(item => item.label === 'Arriscada');
  if (!consultative || !risky) throw new Error('Expected choices not found');
  const base = initialGuidedPulse();
  const good = applyGuidedDelta(base, consultative.delta);
  const bad = applyGuidedDelta(base, risky.delta);
  assert.ok(good.trust > base.trust);
  assert.ok(good.resistance < base.resistance);
  assert.ok(bad.resistance > base.resistance);
  assert.ok(bad.trust < base.trust);
});

test('Decision Sprint result translates score and pulse into coaching profile', () => {
  const result = guidedResult(100, { trust: 80, clarity: 85, readiness: 75, resistance: 20 });
  assert.equal(result.normalized, 20);
  const strongResult = guidedResult(500, { trust: 80, clarity: 85, readiness: 75, resistance: 20 });
  assert.equal(strongResult.normalized, 100);
  assert.equal(strongResult.profile, 'Consultivo e preciso');
});
