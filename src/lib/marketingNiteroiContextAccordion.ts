const contextStageDescriptions = [
  'SEO, mídia e presença digital para colocar a empresa diante da demanda certa.',
  'Site e páginas que transformam visita em interesse, confiança e próximo passo.',
  'Tracking, GA4, CRM e mensuração para entender origem, comportamento e qualidade.',
  'Integração e automação para levar contatos ao atendimento e acompanhar oportunidades.',
];

const flowSelector = '.mn-hollywood section.mn-context .mn-context-flow';

function enhanceContextFlow() {
  document.querySelectorAll<HTMLElement>(flowSelector).forEach((flow) => {
    flow.removeAttribute('aria-hidden');

    const items = Array.from(flow.querySelectorAll<HTMLElement>(':scope > span'));
    items.forEach((item, index) => {
      if (!contextStageDescriptions[index]) return;

      item.dataset.description = contextStageDescriptions[index];
      item.dataset.contextStage = String(index);
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');
      item.setAttribute('aria-label', `${item.textContent?.trim() ?? ''}. Clique para ver a explicação.`);
      item.setAttribute('title', 'Clique para ver detalhes');
    });
  });
}

function toggleContextItem(item: HTMLElement) {
  const flow = item.closest<HTMLElement>('.mn-context-flow');
  if (!flow) return;

  const willOpen = !item.classList.contains('is-open');

  flow.querySelectorAll<HTMLElement>(':scope > span').forEach((other) => {
    other.classList.remove('is-open');
    other.setAttribute('aria-expanded', 'false');
  });

  if (willOpen) {
    item.classList.add('is-open');
    item.setAttribute('aria-expanded', 'true');
  }
}

export function initializeMarketingNiteroiContextAccordion() {
  enhanceContextFlow();

  const observer = new MutationObserver(() => enhanceContextFlow());
  observer.observe(document.body, { childList: true, subtree: true });

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const item = target?.closest<HTMLElement>(`${flowSelector} > span`);
    if (!item) return;
    toggleContextItem(item);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;

    const target = event.target as HTMLElement | null;
    const item = target?.closest<HTMLElement>(`${flowSelector} > span`);
    if (!item) return;

    event.preventDefault();
    toggleContextItem(item);
  });
}
