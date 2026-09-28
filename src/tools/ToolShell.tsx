import { useEffect, useState, type ReactNode } from 'react';
import { COOKIE_CONSENT_KEY, configureAnalytics, getCookieConsent, updateAnalyticsConsent } from '../lib/analytics';
import { baseUrl, getToolMeta, toolSchema, type ToolPage } from './catalog';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';

export function ToolShell({
  children,
  isCac = false,
  isFunnel = false,
}: {
  children: ReactNode;
  isCac?: boolean;
  isFunnel?: boolean;
}) {
  const [consentNeeded, setConsentNeeded] = useState(false);
  const page: ToolPage = isFunnel ? 'funnel' : isCac ? 'cac' : 'hub';
  const tool = page === 'hub' ? null : getToolMeta(page);

  useEffect(() => {
    setConsentNeeded(!getCookieConsent());
    const title = tool?.title ?? 'Ferramentas de Growth | Cout Solutions';
    const description = tool?.description ?? 'Ferramentas gratuitas da Cout Solutions para analisar aquisição, funil de vendas, conversão e crescimento com seus próprios dados.';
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

  return <div className={isFunnel ? 'growth-app growth-funnel' : 'growth-app'} data-analytics-ignore="true">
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
      <div><strong>Sua privacidade, sua escolha.</strong><p>Com sua autorização, medimos o uso das ferramentas. Os valores dos cálculos não são enviados ao Analytics. <a href="/cookies">Política de cookies</a>.</p></div>
      <button onClick={() => consent(false)}>Apenas essenciais</button>
      <button className="growth-button" onClick={() => consent(true)}>Aceitar análise</button>
    </aside>}
  </div>;
}

export function Breadcrumb({ isCac = false, isFunnel = false }: { isCac?: boolean; isFunnel?: boolean }) {
  const tool = isFunnel ? getToolMeta('funnel') : isCac ? getToolMeta('cac') : null;
  return <nav className="growth-breadcrumb" aria-label="Breadcrumb">
    <a href="/">Início</a><span aria-hidden="true">/</span>
    {tool ? <><a href="/ferramentas">Ferramentas</a><span aria-hidden="true">/</span><span aria-current="page">{tool.name}</span></> : <span aria-current="page">Ferramentas</span>}
  </nav>;
}

