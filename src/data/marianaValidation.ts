export function normalizeInput(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

export function isGenericLeadEmail(value: string) {
  const email = value.trim().toLowerCase();
  const basicFormat = /\S+@\S+\.\S+/.test(email);
  if (!basicFormat) return true;

  const [local, domain] = email.split('@');
  if (!local || !domain) return true;

  const firstDomainPart = domain.split('.')[0];
  const genericWords = ['eu', 'teste', 'test', 'email', 'nome', 'exemplo', 'contato', 'usuario'];

  return genericWords.includes(local) || local === firstDomainPart;
}

export function needsClarification(value: string) {
  const text = normalizeInput(value);
  if (!text) return true;
  if (text.length <= 2) return true;
  return ['?', 'ok', 'sim', 'nao', 'não', 'talvez', 'depende'].includes(text);
}
