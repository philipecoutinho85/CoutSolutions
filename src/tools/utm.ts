import { campaignValue, normalizeUtmValue, origin, sitePath } from '../lib/measurement';
export { normalizeUtmValue };

export type UtmInputs = {
  destination: string;
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
};

export type UtmField = keyof UtmInputs;

export type UtmPreset = {
  id: string;
  label: string;
  source: string;
  medium: string;
};

export const emptyUtmInputs: UtmInputs = {
  destination: '',
  source: '',
  medium: '',
  campaign: '',
  term: '',
  content: '',
};

export const utmPresets: readonly UtmPreset[] = [
  { id: 'google', label: 'Google Ads', source: 'google', medium: 'cpc' },
  { id: 'meta', label: 'Meta Ads', source: 'meta', medium: 'paid_social' },
  { id: 'linkedin', label: 'LinkedIn Ads', source: 'linkedin', medium: 'paid_social' },
  { id: 'tiktok', label: 'TikTok Ads', source: 'tiktok', medium: 'paid_social' },
  { id: 'email', label: 'E-mail', source: 'newsletter', medium: 'email' },
  { id: 'whatsapp', label: 'WhatsApp', source: 'whatsapp', medium: 'messaging' },
] as const;

export function validateUtmInputs(input: UtmInputs) {
  const errors: Partial<Record<UtmField, string>> = {};
  let url: URL | null = null;
  try {
    url = new URL(input.destination.trim());
    if (url.username || url.password || !['http:', 'https:'].includes(url.protocol)) throw new Error('protocol');
    if (['www.coutsolutions.com.br', 'coutsolutions.com.br'].includes(url.hostname)) {
      url.protocol = 'https:';
      const path = sitePath(url.href);
      if (path) { url.host = new URL(origin).host; url.pathname = path; }
      else errors.destination = 'Escolha uma página publicada da Cout Solutions.';
    }
  } catch {
    errors.destination = 'Informe uma URL completa começando com http:// ou https://.';
  }
  if (!input.source.trim()) errors.source = 'Informe a origem da campanha.';
  if (!input.medium.trim()) errors.medium = 'Informe a mídia da campanha.';
  if (!input.campaign.trim()) errors.campaign = 'Informe o nome da campanha.';
  for (const key of ['source', 'medium', 'campaign', 'content', 'term'] as const) {
    if (input[key].trim() && !campaignValue(input[key])) errors[key] = 'Use um rótulo de campanha curto e sem dados pessoais.';
  }
  return { valid: Object.keys(errors).length === 0, errors, url };
}

export function buildUtmUrl(input: UtmInputs, normalize = true) {
  const checked = validateUtmInputs(input);
  if (!checked.valid || !checked.url) return null;
  const url = new URL(checked.url.toString());
  const value = (raw: string) => normalize ? normalizeUtmValue(raw) : raw.trim();
  const pairs: Array<[string, string]> = [
    ['utm_source', input.source],
    ['utm_medium', input.medium],
    ['utm_campaign', input.campaign],
    ['utm_term', input.term],
    ['utm_content', input.content],
  ];
  for (const [key, raw] of pairs) {
    const next = value(raw);
    if (next) url.searchParams.set(key, next);
    else url.searchParams.delete(key);
  }
  return url.toString();
}

export function utmChecklist(input: UtmInputs) {
  const requiredFilled = Boolean(input.source.trim() && input.medium.trim() && input.campaign.trim());
  const normalized = [input.source, input.medium, input.campaign].every(value => value === normalizeUtmValue(value));
  const descriptiveCampaign = normalizeUtmValue(input.campaign).length >= 4;
  return {
    requiredFilled,
    normalized,
    descriptiveCampaign,
  };
}
