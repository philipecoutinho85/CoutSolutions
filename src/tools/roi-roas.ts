export type RoiRoasInputs = {
  adSpend: string;
  revenue: string;
  otherCosts: string;
  margin: string;
  conversions: string;
};

export type RoiRoasField = keyof RoiRoasInputs;

export type RoiRoasValues = {
  adSpend: number;
  revenue: number;
  otherCosts: number;
  margin: number | null;
  conversions: number | null;
};

export type RoiRoasResult = {
  totalInvestment: number;
  roas: number;
  roasPercent: number;
  simpleRoi: number;
  contribution: number | null;
  contributionProfit: number | null;
  contributionRoi: number | null;
  breakEvenRoas: number | null;
  mediaCpa: number | null;
  totalCostPerConversion: number | null;
  ticket: number | null;
};

export const emptyRoiRoasInputs: RoiRoasInputs = {
  adSpend: '',
  revenue: '',
  otherCosts: '',
  margin: '',
  conversions: '',
};

export function parseLocaleNumber(value: string) {
  const compact = value.trim().replace(/\s+/g, '');
  if (!compact) return null;
  let normalized = compact;
  if (compact.includes(',')) normalized = compact.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(compact)) normalized = compact.replace(/\./g, '');
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function validateRoiRoasInputs(input: RoiRoasInputs) {
  const errors: Partial<Record<RoiRoasField, string>> = {};
  const adSpend = parseLocaleNumber(input.adSpend);
  const revenue = parseLocaleNumber(input.revenue);
  const otherCosts = parseLocaleNumber(input.otherCosts);
  const margin = parseLocaleNumber(input.margin);
  const conversions = parseLocaleNumber(input.conversions);

  if (adSpend === null || adSpend <= 0) errors.adSpend = 'Informe um investimento em anúncios maior que zero.';
  if (revenue === null || revenue < 0) errors.revenue = 'Informe uma receita atribuída válida.';
  if (input.otherCosts.trim() && (otherCosts === null || otherCosts < 0)) errors.otherCosts = 'Informe outros custos válidos ou deixe em branco.';
  if (input.margin.trim() && (margin === null || margin <= 0 || margin > 100)) errors.margin = 'Use uma margem maior que 0% e de até 100%.';
  if (input.conversions.trim() && (conversions === null || conversions <= 0 || !Number.isInteger(conversions))) errors.conversions = 'Informe um número inteiro de conversões maior que zero.';

  const values: RoiRoasValues = {
    adSpend: adSpend ?? 0,
    revenue: revenue ?? 0,
    otherCosts: input.otherCosts.trim() ? (otherCosts ?? 0) : 0,
    margin: input.margin.trim() ? margin : null,
    conversions: input.conversions.trim() ? conversions : null,
  };

  const totalInvestment = values.adSpend + values.otherCosts;
  if (!Number.isFinite(totalInvestment) || totalInvestment > Number.MAX_SAFE_INTEGER || values.revenue > Number.MAX_SAFE_INTEGER) {
    errors.adSpend = 'Este cenário excede o limite de precisão. Revise os valores informados.';
  }

  return { valid: Object.keys(errors).length === 0, errors, values };
}

export function calculateRoiRoas(values: RoiRoasValues): RoiRoasResult {
  const totalInvestment = values.adSpend + values.otherCosts;
  const roas = values.revenue / values.adSpend;
  const simpleRoi = ((values.revenue - totalInvestment) / totalInvestment) * 100;
  const contribution = values.margin === null ? null : values.revenue * (values.margin / 100);
  const contributionProfit = contribution === null ? null : contribution - totalInvestment;
  const contributionRoi = contributionProfit === null ? null : (contributionProfit / totalInvestment) * 100;
  const breakEvenRoas = values.margin === null
    ? null
    : totalInvestment / (values.adSpend * (values.margin / 100));
  const mediaCpa = values.conversions === null ? null : values.adSpend / values.conversions;
  const totalCostPerConversion = values.conversions === null ? null : totalInvestment / values.conversions;
  const ticket = values.conversions === null ? null : values.revenue / values.conversions;

  return {
    totalInvestment,
    roas,
    roasPercent: roas * 100,
    simpleRoi,
    contribution,
    contributionProfit,
    contributionRoi,
    breakEvenRoas,
    mediaCpa,
    totalCostPerConversion,
    ticket,
  };
}
