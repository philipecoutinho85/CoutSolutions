import { useEffect, useState, type ReactNode } from 'react';
import { COOKIE_CONSENT_KEY, trackEvent, configureAnalytics, getCookieConsent, updateAnalyticsConsent } from '../lib/analytics';
import { baseUrl, getToolMeta, toolSchema, type ToolId, type ToolPage } from './catalog';
import { clickTarget } from '../lib/journey';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';

export function ToolShell({
  children,
  isCac = false,
  isFunnel = false,
  toolId,
}: {
  children: ReactNode;
  isCac?: boolean;
  isFunnel?: boolean;
  toolId?: ToolId;
}) {
  const [consentNeeded, setConsentNeeded] = useState(false);
  const page: ToolPage = toolId ?? (isFunnel ? 'funnel' : isCac ? 'cac' : 'hub');
  const tool = page === 'hub' ? null : getToolMeta(page);

  useEffect(() => {
    setConsentNeeded(!getCookieConsent());
    const title = tool?.title ?? 'Ferramentas de Growth | Cout Solutions';
    const description = tool?.description ?? 'Ferramentas gratuitas da Cout Solutions para analisar aquisição, funil de vendas, performance, mensuração e crescimento com seus próprios dados.';
    const canonicalUrl = baseUrl + (tool?.path ?? '/ferramentas');
    const undoMeta = applySeoMeta({ title, description, canonicalUrl });
    const undoSchema = createJsonLdScript('cout-tools-schema', toolSchema(page));
    return () => { undoMeta(); undoSchema(); };
  }, [page, tool]);

  const consent = (all: boolean) => {
    try { localStorage.setItem(COOKIE_CONSENT_KEY, all ? 'all' : 'essential'); } catch { /* Calculations remain available. */ }
    updateAnalyticsConsent(all);
    if (all) configureAnalytics();
    setConsentNeeded(false);
    window.dispatchEvent(new Event('cout-tools-consent'));
  };

  const className = page === 'hub' ? 'growth-app growth-hub' : `growth-app growth-${page}`;

  return <div className={className} data-analytics-ignore="true" onClickCapture={event => {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (!link || link.closest('form')) return;
    trackEvent('tool_link_click', { click_target: clickTarget(link.href), click_area: link.closest('nav,main,footer,header')?.tagName.toLowerCase() });
  }}>
    <a className="growth-skip" href="#tool-main">Pular para o conteúdo</a>
    <header className="growth-header">
      <a className="growth-brand" href="/" aria-label="Cout Solutions — início"><img src="/logo.svg" width="32" height="32" alt="" /><span>Cout Solutions</span></a>
      <nav aria-label="Navegação principal"><a href="/ferramentas" aria-current={page === 'hub' ? 'page' : undefined}>Ferramentas</a><a href="/insights">Insights</a></nav>
    </header>
    <main id="tool-main" className="growth-main">{children}</main>
    <footer className="growth-footer">
      <a href="/">Cout Solutions</a>
      <span>Growth · Technology · Intelligence</span>
      <nav aria-label="Links do rodapé"><a href="/ferramentas">Ferramentas</a><a href="/privacy">Privacidade</a><a href="/cookies">Cookies</a><button onClick={() => setConsentNeeded(true)}>Preferências de cookies</button></nav>
    </footer>
    {consentNeeded && <aside className="growth-consent" aria-label="Preferências de cookies">
      <div><strong>Sua privacidade, sua escolha.</strong><p>Com sua autorização, medimos o uso das ferramentas. Os valores dos cálculos e URLs geradas não são enviados ao Analytics. <a href="/cookies">Política de cookies</a>.</p></div>
      <button onClick={() => consent(false)}>Apenas essenciais</button>
      <button className="growth-button" onClick={() => consent(true)}>Aceitar análise</button>
    </aside>}
  </div>;
}

export function Breadcrumb({ isCac = false, isFunnel = false, toolId }: { isCac?: boolean; isFunnel?: boolean; toolId?: ToolId }) {
  const resolvedTool = toolId ?? (isFunnel ? 'funnel' : isCac ? 'cac' : null);
  const tool = resolvedTool ? getToolMeta(resolvedTool) : null;
  return <nav className="growth-breadcrumb" aria-label="Breadcrumb">
    <a href="/">Início</a><span aria-hidden="true">/</span>
    {tool ? <><a href="/ferramentas">Ferramentas</a><span aria-hidden="true">/</span><span aria-current="page">{tool.name}</span></> : <span aria-current="page">Ferramentas</span>}
  </nav>;
}
