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
  assert.ok(analysis.nextState.resistance >= scenario.initialState.resistance);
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
  const debrief = buildSalesDebrief(boosted, emptyProspectState(scenario));
  assert.equal(debrief.strongest, 'discovery');
  assert.ok(debrief.nextQuestion.length > 20);
  assert.ok(debrief.diagnostic.length > 20);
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
  const prepared = {
    ...emptyProspectState(scenario),
    trust: 68,
    openness: 62,
    resistance: 28,
    urgency: 58,
    painClarity: 70,
    valuePerception: 62,
    nextStepReadiness: 52,
  };
  const analysis = analyzeSalesMessage({
    text: 'Faz sentido. Como essa decisão passa por você e pelo CEO, podemos agendar 30 minutos na próxima semana para mapear as perdas antes de falar em troca?',
    turn: 4,
    scenario,
    difficulty: 'normal',
    scores,
    prospectState: prepared,
  });
  assert.equal(analysis.advanced, true);
  assert.equal(analysis.prospectReply, scenario.success);
});

test('Sensitive information stays gated when trust and context are insufficient', () => {
  const lowTrust = { ...emptyProspectState(scenario), trust: 18, openness: 15, resistance: 70 };
  const analysis = analyzeSalesMessage({
    text: 'Qual orçamento vocês têm e quem aprova isso?',
    turn: 0,
    scenario,
    difficulty: 'desafiador',
    scores: emptySalesScores(),
    prospectState: lowTrust,
  });
  assert.equal(analysis.blocked, true);
  assert.equal(analysis.unlockedInfoKey, null);
  assert.ok(analysis.nextState.resistance >= lowTrust.resistance);
});

test('Contextual impact question can unlock deeper information after trust is built', () => {
  const prepared = { ...emptyProspectState(scenario), trust: 62, openness: 58, resistance: 28, painClarity: 55, urgency: 45 };
  const analysis = analyzeSalesMessage({
    text: 'Você mencionou que os leads chegam sem contexto. Qual é o impacto disso na conversão de oportunidade para proposta?',
    turn: 3,
    scenario,
    difficulty: 'normal',
    scores: { discovery: 55, listening: 45, qualification: 20, value: 25, objection: 15, nextStep: 0 },
    prospectState: prepared,
  });
  assert.equal(analysis.category, 'impact');
  assert.equal(analysis.blocked, false);
  assert.equal(analysis.unlockedInfoKey, 'concreteImpact');
  assert.equal(analysis.prospectReply, scenario.disclosures.concreteImpact);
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
  assert.ok(['problem', 'impact'].includes(result.classification.category));
});
