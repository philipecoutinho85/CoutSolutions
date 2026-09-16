export const MAX_MONEY = 1_000_000_000_000;
export const MAX_COUNT = 1_000_000_000;
export const fields = [
  ['marketing', 'Investimento em marketing', 'money', true],
  ['sales', 'Investimento comercial / vendas', 'money', true],
  ['customers', 'Novos clientes', 'count', true],
  ['visitors', 'Visitantes', 'count', false],
  ['leads', 'Leads', 'count', false],
  ['opportunities', 'Oportunidades', 'count', false],
  ['revenue', 'Receita dos novos clientes', 'money', false],
  ['ticket', 'Ticket médio por novo cliente', 'money', false],
  ['margin', 'Margem de contribuição antes da aquisição (%)', 'percent', false],
  ['adSpend', 'Investimento em mídia (já incluído no marketing)', 'money', false],
  ['adRevenue', 'Receita atribuída à mídia', 'money', false],
] as const;
export type Field = typeof fields[number][0];
export type Inputs = Record<Field, string>;
export type Values = Record<Field, number | null>;
export const emptyInputs = Object.fromEntries(fields.map(([key]) => [key, ''])) as Inputs;

// Accept Brazilian currency and ungrouped decimal input; reject partial parses.
export function parseValue(raw: string, kind: 'money' | 'count' | 'percent'): number | null {
  let value = raw.trim();
  if (!value) return null;
  value = value.replace(/^R\$\s*/, '').replace(/\s/g, '');
  if (kind === 'count') {
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(value)) return NaN;
    value = value.replace(/\./g, '');
  } else if (value.includes(',')) {
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(value)) return NaN;
    value = value.replace(/\./g, '').replace(',', '.');
  } else if (/^\d{1,3}(?:\.\d{3})+$/.test(value)) {
    value = value.replace(/\./g, '');
  } else if (!/^\d+(?:\.\d{1,2})?$/.test(value)) return NaN;
  const number = Number(value);
  const maximum = kind === 'percent' ? 100 : kind === 'count' ? MAX_COUNT : MAX_MONEY;
  return Number.isFinite(number) && number >= 0 && number <= maximum ? number : NaN;
}

export function validateInputs(input: Inputs) {
  const values = {} as Values;
  const errors: Partial<Record<Field, string>> = {};
  for (const [key, label, kind, required] of fields) {
    const value = parseValue(input[key], kind);
    values[key] = value;
    if (value === null && required) errors[key] = `Informe ${label.toLowerCase()}. Use 0 se não houve investimento.`;
    else if (value !== null && !Number.isFinite(value)) errors[key] = kind === 'percent' ? 'Informe uma margem entre 0 e 100%.' : kind === 'count' ? 'Informe um número inteiro entre 0 e 1 bilhão.' : 'Informe um valor de 0 a R$ 1 trilhão, com até duas casas decimais.';
  }
  if (values.adSpend !== null && values.marketing !== null && values.adSpend > values.marketing) errors.adSpend = 'A mídia é parte do marketing: não pode superar o total informado.';
  return { values, errors, valid: Object.keys(errors).length === 0 };
}

const ratio = (numerator: number | null, denominator: number | null) => numerator !== null && denominator !== null && denominator > 0 ? numerator / denominator : null;
export function calculate(v: Values) {
  const total = v.marketing! + v.sales!;
  const customers = v.customers!;
  const revenue = v.revenue ?? (v.ticket !== null ? v.ticket * customers : null);
  const warnings: string[] = [];
  const stages = [['visitors', 'visitantes'], ['leads', 'leads'], ['opportunities', 'oportunidades'], ['customers', 'clientes']] as const;
  const present = stages.filter(([key]) => v[key] !== null);
  for (let i = 1; i < present.length; i++) {
    const [before, beforeLabel] = present[i - 1];
    const [after, afterLabel] = present[i];
    if (v[after]! > v[before]!) warnings.push(`Há mais ${afterLabel} do que ${beforeLabel}. Confira se os dados representam a mesma jornada e período; as taxas podem não ser comparáveis.`);
  }
  if (total === 0) warnings.push('O investimento informado é zero. Verifique se equipe, ferramentas e produção foram incluídas antes de interpretar o CAC.');
  return {
    total, customers, revenue, revenueEstimated: v.revenue === null && v.ticket !== null,
    cac: ratio(total, customers), cpl: ratio(v.marketing, v.leads),
    visitorLead: ratio(v.leads, v.visitors), leadCustomer: ratio(customers, v.leads),
    opportunityCustomer: ratio(customers, v.opportunities), leadsPerCustomer: ratio(v.leads, customers),
    roas: ratio(v.adRevenue, v.adSpend),
    roi: revenue !== null && v.margin !== null && total > 0 ? ((revenue * v.margin / 100) - total) / total : null,
    contribution: revenue !== null && v.margin !== null ? revenue * v.margin / 100 : null,
    warnings, coherentFunnel: !warnings.some(warning => warning.startsWith('Há mais')),
  };
}
export type Result = ReturnType<typeof calculate>;
export function project(v: Values, goal: number) {
  const r = calculate(v);
  if (!Number.isInteger(goal) || goal <= 0 || goal > MAX_COUNT || !v.customers || !r.coherentFunnel) return null;
  const scale = goal / v.customers;
  return {
    goal, investment: r.total * scale,
    leads: v.leads !== null && v.leads > 0 ? Math.ceil(v.leads * scale) : null,
    opportunities: v.opportunities !== null && v.opportunities > 0 ? Math.ceil(v.opportunities * scale) : null,
    visitors: v.visitors !== null && v.visitors > 0 ? Math.ceil(v.visitors * scale) : null,
  };
}
export const money = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 });
export const number = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
export const percent = (n: number) => `${number(n * 100)}%`;
