import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  analyzeSalesMessage,
  applySalesDeltas,
  buildSalesDebrief,
  emptySalesScores,
  insideSalesScenarios,
  overallSalesScore,
} from '../src/tools/inside-sales.ts';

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
  assert.notEqual(analysis.prospectReply, scenario.opening);
});

test('Inside Sales simulator penalizes early pressure and premature agenda', () => {
  const scores = emptySalesScores();
  const analysis = analyzeSalesMessage({
    text: 'Garanto o resultado. Podemos agendar uma reunião e decidir agora?',
    turn: 0,
    scenario,
    difficulty: 'desafiador',
    scores,
  });
  assert.ok(analysis.deltas.objection < 0);
  assert.ok(analysis.deltas.nextStep < 0);
  assert.ok(analysis.critical);
});

test('Inside Sales score caps dimensions and produces a debrief', () => {
  const initial = emptySalesScores();
  const boosted = applySalesDeltas(initial, {
    discovery: 140,
    listening: 80,
    qualification: 70,
    value: 65,
    objection: 50,
    nextStep: 40,
  });
  assert.equal(boosted.discovery, 100);
  assert.ok(overallSalesScore(boosted) > 0);
  const debrief = buildSalesDebrief(boosted);
  assert.equal(debrief.strongest, 'discovery');
  assert.ok(debrief.nextQuestion.length > 20);
});

test('Inside Sales next step can advance after enough context', () => {
  const scores = {
    discovery: 70,
    listening: 60,
    qualification: 55,
    value: 55,
    objection: 45,
    nextStep: 10,
  };
  const analysis = analyzeSalesMessage({
    text: 'Faz sentido. Como essa decisão passa por você e pelo CEO, podemos agendar 30 minutos na próxima semana para mapear as perdas antes de falar em troca?',
    turn: 4,
    scenario,
    difficulty: 'normal',
    scores,
  });
  assert.equal(analysis.advanced, true);
  assert.equal(analysis.prospectReply, scenario.success);
});
