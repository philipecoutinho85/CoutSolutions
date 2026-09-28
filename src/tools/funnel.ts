export type FunnelInputs = {
  revenueGoal: string;
  ticket: string;
  visitorToLead: string;
  leadToOpportunity: string;
  opportunityToProposal: string;
  proposalToSale: string;
  cpl: string;
};

export type FunnelField = keyof FunnelInputs;

export type FunnelValues = {
  revenueGoal: number;
  ticket: number;
  visitorToLead: number;
  leadToOpportunity: number;
  opportunityToProposal: number;
  proposalToSale: number;
  cpl: number | null;
};

export type FunnelStageKey =
  | 'visitorToLead'
  | 'leadToOpportunity'
  | 'opportunityToProposal'
  | 'proposalToSale';

export type FunnelImpact = {
  key: FunnelStageKey;
  label: string;
  currentRate: number;
  improvedRate: number;
  visitors: number;
  reduction: number;
};

export type FunnelResult = {
  visitors: number;
  leads: number;
  opportunities: number;
  proposals: number;
  sales: number;
  projectedRevenue: number;
  overallConversion: number;
  leadsPerSale: number;
  estimatedSpend: number | null;
  impacts: FunnelImpact[];
  bestImpact: FunnelImpact | null;
};

export const emptyFunnelInputs: FunnelInputs = {
  revenueGoal: '',
  ticket: '',
  visitorToLead: '',
  leadToOpportunity: '',
  opportunityToProposal: '',
  proposalToSale: '',
  cpl: '',
};

const percentFields: FunnelStageKey[] = [
  'visitorToLead',
  'leadToOpportunity',
  'opportunityToProposal',
  'proposalToSale',
];

export function parseLocaleNumber(value: string) {
  const compact = value.trim().replace(/\s+/g, '');
  if (!compact) return null;
  let normalized = compact;
  if (compact.includes(',')) {
    normalized = compact.replace(/\./g, '').replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3})+$/.test(compact)) {
    normalized = compact.replace(/\./g, '');
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function validateFunnelInputs(input: FunnelInputs) {
  const errors: Partial<Record<FunnelField, string>> = {};
  const values = {} as FunnelValues;

  for (const field of ['revenueGoal', 'ticket'] as const) {
    const parsed = parseLocaleNumber(input[field]);
    if (parsed === null || parsed <= 0) {
      errors[field] = field === 'revenueGoal'
        ? 'Informe uma meta de receita maior que zero.'
        : 'Informe um ticket médio maior que zero.';
    } else {
      values[field] = parsed;
    }
  }

  for (const field of percentFields) {
    const parsed = parseLocaleNumber(input[field]);
    if (parsed === null || parsed <= 0 || parsed > 100) {
      errors[field] = 'Use uma taxa maior que 0% e de até 100%.';
    } else {
      values[field] = parsed;
    }
  }

  const cpl = parseLocaleNumber(input.cpl);
  if (input.cpl.trim() && (cpl === null || cpl < 0)) {
    errors.cpl = 'Informe um CPL válido ou deixe o campo em branco.';
  }
  values.cpl = input.cpl.trim() ? cpl : null;

  // Keep whole-person volumes within JavaScript's exact integer range.
  // This only rejects unsafe scenarios; the reverse-funnel formula is unchanged.
  if (Object.keys(errors).length === 0) {
    const volumes = buildVolumes(values);
    const monetaryValues = [values.revenueGoal, values.ticket, volumes.sales * values.ticket];
    if (values.cpl !== null) monetaryValues.push(values.cpl, volumes.leads * values.cpl);
    if (!Object.values(volumes).every(Number.isSafeInteger)
      || monetaryValues.some(value => !Number.isFinite(value) || value > Number.MAX_SAFE_INTEGER)) {
      errors.revenueGoal = 'Este cenário excede o limite de precisão. Revise a meta, o ticket e as taxas informadas.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values,
  };
}

function buildVolumes(values: FunnelValues) {
  const sales = Math.max(1, Math.ceil(values.revenueGoal / values.ticket));
  const proposals = Math.ceil(sales / (values.proposalToSale / 100));
  const opportunities = Math.ceil(proposals / (values.opportunityToProposal / 100));
  const leads = Math.ceil(opportunities / (values.leadToOpportunity / 100));
  const visitors = Math.ceil(leads / (values.visitorToLead / 100));
  return { visitors, leads, opportunities, proposals, sales };
}

export function calculateFunnel(values: FunnelValues): FunnelResult {
  const volumes = buildVolumes(values);
  const overallConversion =
    (values.visitorToLead / 100) *
    (values.leadToOpportunity / 100) *
    (values.opportunityToProposal / 100) *
    (values.proposalToSale / 100) *
    100;

  const stageMeta: Array<[FunnelStageKey, string]> = [
    ['visitorToLead', 'Visitante → lead'],
    ['leadToOpportunity', 'Lead → oportunidade'],
    ['opportunityToProposal', 'Oportunidade → proposta'],
    ['proposalToSale', 'Proposta → venda'],
  ];

  const impacts = stageMeta.map(([key, label]) => {
    const improvedRate = Math.min(100, values[key] + 1);
    const scenario = buildVolumes({ ...values, [key]: improvedRate });
    return {
      key,
      label,
      currentRate: values[key],
      improvedRate,
      visitors: scenario.visitors,
      reduction: Math.max(0, volumes.visitors - scenario.visitors),
    };
  });

  const bestImpact = impacts.reduce<FunnelImpact | null>(
    (best, impact) => !best || impact.reduction > best.reduction ? impact : best,
    null,
  );

  return {
    ...volumes,
    projectedRevenue: volumes.sales * values.ticket,
    overallConversion,
    leadsPerSale: volumes.leads / volumes.sales,
    estimatedSpend: values.cpl === null ? null : volumes.leads * values.cpl,
    impacts,
    bestImpact,
  };
}
