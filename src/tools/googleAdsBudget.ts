export type BudgetField = 'budget' | 'cpc' | 'conversion' | 'qualification' | 'closing' | 'ticket' | 'margin';

export type BudgetInputs = Record<BudgetField, string>;
export type BudgetValues = Record<BudgetField, number | null>;

export const defaultBudgetInputs: BudgetInputs = {
  budget: '3000',
  cpc: '8',
  conversion: '5',
  qualification: '60',
  closing: '20',
  ticket: '',
  margin: '',
};

export const budgetFields = [
  ['budget', 'Orçamento mensal de mídia', 'money', true],
  ['cpc', 'CPC médio estimado', 'money', true],
  ['conversion', 'Conversão da landing page', 'percent', true],
  ['qualification', 'Taxa de qualificação', 'percent', true],
  ['closing', 'Taxa de fechamento', 'percent', true],
  ['ticket', 'Ticket médio', 'money', false],
  ['margin', 'Margem de contribuição', 'percent', false],
] as const;

const MAX_MONEY = 1_000_000_000;

export function parseBudgetValue(raw: string, kind: 'money' | 'percent'): number | null {
  let value = raw.trim();
  if (!value) return null;
  value = value.replace(/^R\$\s*/, '').replace(/\s/g, '');
  if (value.includes(',')) {
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(value)) return NaN;
    value = value.replace(/\./g, '').replace(',', '.');
  } else if (/^\d{1,3}(?:\.\d{3})+$/.test(value)) {
    value = value.replace(/\./g, '');
  } else if (!/^\d+(?:\.\d{1,2})?$/.test(value)) {
    return NaN;
  }
  const number = Number(value);
  const max = kind === 'percent' ? 100 : MAX_MONEY;
  return Number.isFinite(number) && number >= 0 && number <= max ? number : NaN;
}

export function validateBudgetInputs(input: BudgetInputs) {
  const values = {} as BudgetValues;
  const errors: Partial<Record<BudgetField, string>> = {};
  for (const [key, label, kind, required] of budgetFields) {
    const value = parseBudgetValue(input[key], kind);
    values[key] = value;
    if (value === null && required) errors[key] = `Informe ${label.toLowerCase()}.`;
    else if (value !== null && !Number.isFinite(value)) errors[key] = kind === 'percent' ? 'Informe um percentual entre 0 e 100.' : 'Informe um valor monetário válido.';
  }
  if (values.cpc !== null && Number.isFinite(values.cpc) && values.cpc <= 0) errors.cpc = 'O CPC precisa ser maior que zero para estimar cliques.';
  return { values, errors, valid: Object.keys(errors).length === 0 };
}

const rate = (value: number | null) => (value ?? 0) / 100;
const safeDivide = (numerator: number, denominator: number) => denominator > 0 ? numerator / denominator : null;

export function calculateBudget(values: BudgetValues) {
  const budget = values.budget ?? 0;
  const cpc = values.cpc ?? 0;
  const clicks = cpc > 0 ? budget / cpc : 0;
  const leads = clicks * rate(values.conversion);
  const qualified = leads * rate(values.qualification);
  const customers = qualified * rate(values.closing);
  const cpl = safeDivide(budget, leads);
  const cpql = safeDivide(budget, qualified);
  const cac = safeDivide(budget, customers);
  const revenue = values.ticket !== null ? customers * values.ticket : null;
  const contribution = revenue !== null && values.margin !== null ? revenue * rate(values.margin) : null;
  return { budget, clicks, leads, qualified, customers, cpl, cpql, cac, revenue, contribution };
}

function scaleRate(value: number | null, factor: number) {
  if (value === null) return null;
  return Math.min(100, Math.max(0, value * factor));
}

export function scenarioValues(values: BudgetValues, mode: 'conservative' | 'base' | 'efficient'): BudgetValues {
  if (mode === 'base') return { ...values };
  const factor = mode === 'conservative' ? 0.85 : 1.15;
  return {
    ...values,
    conversion: scaleRate(values.conversion, factor),
    qualification: scaleRate(values.qualification, factor),
    closing: scaleRate(values.closing, factor),
  };
}

export type SensitivityKey = 'budget' | 'cpc' | 'conversion' | 'qualification' | 'closing';
export type SensitivityItem = { key: SensitivityKey; label: string; customers: number; delta: number };

export function sensitivity(values: BudgetValues): SensitivityItem[] {
  const base = calculateBudget(values).customers;
  const variants: Array<[SensitivityKey, string, BudgetValues]> = [
    ['budget', '+20% orçamento', { ...values, budget: (values.budget ?? 0) * 1.2 }],
    ['cpc', '-20% CPC', { ...values, cpc: (values.cpc ?? 0) * 0.8 }],
    ['conversion', '+1 p.p. conversão', { ...values, conversion: Math.min(100, (values.conversion ?? 0) + 1) }],
    ['qualification', '+10% qualificação', { ...values, qualification: scaleRate(values.qualification, 1.1) }],
    ['closing', '+10% fechamento', { ...values, closing: scaleRate(values.closing, 1.1) }],
  ];
  return variants.map(([key, label, next]) => {
    const customers = calculateBudget(next).customers;
    return { key, label, customers, delta: customers - base };
  }).sort((a, b) => b.delta - a.delta);
}

export type Diagnostic = { title: string; text: string; tone: 'neutral' | 'attention' | 'positive' };

export function diagnostics(values: BudgetValues): Diagnostic[] {
  const result = calculateBudget(values);
  const items: Diagnostic[] = [];
  if (result.clicks < 30) {
    items.push({ title: 'Volume reduzido de dados', text: `Com cerca de ${formatNumber(result.clicks, 0)} cliques no cenário, pequenas variações podem alterar bastante a leitura das taxas.`, tone: 'attention' });
  }
  if ((values.conversion ?? 0) >= 20) {
    items.push({ title: 'Premissa de conversão elevada', text: 'Valide a taxa de conversão informada com dados históricos da landing page antes de usá-la como base para decisões.', tone: 'attention' });
  }
  const stages = [
    { key: 'conversion', label: 'landing page', value: values.conversion ?? 0 },
    { key: 'qualification', label: 'qualificação', value: values.qualification ?? 0 },
    { key: 'closing', label: 'processo comercial', value: values.closing ?? 0 },
  ];
  const weakest = [...stages].sort((a, b) => a.value - b.value)[0];
  if (weakest?.key === 'conversion') items.push({ title: 'Maior perda proporcional: conversão', text: 'Neste cenário, a taxa da landing page é a menor retenção entre as etapas informadas. Melhorá-la pode mudar o volume de leads sem alterar a verba.', tone: 'neutral' });
  if (weakest?.key === 'qualification') items.push({ title: 'Maior perda proporcional: qualificação', text: 'Neste cenário, a passagem de lead para lead qualificado é a menor retenção do funil. Aumentar volume sem revisar qualidade pode ampliar desperdício.', tone: 'neutral' });
  if (weakest?.key === 'closing') items.push({ title: 'Maior perda proporcional: fechamento', text: 'Neste cenário, a etapa comercial exerce forte influência sobre o CAC de mídia estimado.', tone: 'neutral' });
  const top = sensitivity(values)[0];
  if (top) items.push({ title: 'Principal sensibilidade da simulação', text: `${top.label} produz a maior variação estimada de clientes entre os testes definidos nesta ferramenta. Isso é uma leitura matemática, não uma recomendação automática.`, tone: 'positive' });
  return items;
}

export const money = (value: number | null) => value === null ? '—' : value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 });
export const formatNumber = (value: number, digits = 1) => value.toLocaleString('pt-BR', { maximumFractionDigits: digits });
export const percent = (value: number | null) => value === null ? '—' : `${formatNumber(value, 2)}%`;
