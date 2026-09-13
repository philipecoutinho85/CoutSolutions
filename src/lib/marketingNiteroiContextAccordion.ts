const contextStageDescriptions = [
  'SEO, mídia e presença digital para colocar a empresa diante da demanda certa.',
  'Site e páginas que transformam visita em interesse, confiança e próximo passo.',
  'Tracking, GA4, CRM e mensuração para entender origem, comportamento e qualidade.',
  'Integração e automação para levar contatos ao atendimento e acompanhar oportunidades.',
];

const contextPillarDescriptions = [
  'Conecta marketing, site, mídia, CRM e automação para que as frentes trabalhem como um único sistema.',
  'Organiza prioridades, responsabilidades e próximos passos para que a estratégia seja compreensível e executável.',
  'Acompanha origem, eventos, contatos e oportunidades para transformar atividade digital em decisão de negócio.',
];

const flowSelector = '.mn-hollywood section.mn-context .mn-context-flow';
const pillarSelector = '.mn-hollywood section.mn-context .mn-panel-meta';

function enhanceItems(groupSelector: string, descriptions: string[], itemType: string) {
  document.querySelectorAll<HTMLElement>(groupSelector).forEach((group) => {
    group.removeAttribute('aria-hidden');

    const items = Array.from(group.querySelectorAll<HTMLElement>(':scope > span'));
    items.forEach((item, index) => {
      if (!descriptions[index]) return;

      item.dataset.description = descriptions[index];
      item.dataset.contextItem = itemType;
      item.dataset.contextIndex = String(index);
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');
      item.setAttribute('aria-label', `${item.textContent?.trim() ?? ''}. Clique para ver a explicação.`);
      item.setAttribute('title', 'Clique para ver detalhes');
    });
  });
}

function enhanceContextInteractions() {
  enhanceItems(flowSelector, contextStageDescriptions, 'stage');
  enhanceItems(pillarSelector, contextPillarDescriptions, 'pillar');
}

function toggleItem(item: HTMLElement) {
  const group = item.parentElement;
  if (!group) return;

  const willOpen = !item.classList.contains('is-open');

  group.querySelectorAll<HTMLElement>(':scope > span').forEach((other) => {
    other.classList.remove('is-open');
    other.setAttribute('aria-expanded', 'false');
  });

  if (willOpen) {
    item.classList.add('is-open');
    item.setAttribute('aria-expanded', 'true');
  }
}

function getInteractiveItem(target: HTMLElement | null) {
  return target?.closest<HTMLElement>(`${flowSelector} > span, ${pillarSelector} > span`) ?? null;
}

export function initializeMarketingNiteroiContextAccordion() {
  enhanceContextInteractions();

  const observer = new MutationObserver(() => enhanceContextInteractions());
  observer.observe(document.body, { childList: true, subtree: true });

  document.addEventListener('click', (event) => {
    const item = getInteractiveItem(event.target as HTMLElement | null);
    if (!item) return;
    toggleItem(item);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;

    const item = getInteractiveItem(event.target as HTMLElement | null);
    if (!item) return;

    event.preventDefault();
    toggleItem(item);
  });
}
