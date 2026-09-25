import { useEffect, useState, type ReactNode } from 'react';
import { COOKIE_CONSENT_KEY, configureAnalytics, getCookieConsent, updateAnalyticsConsent } from '../lib/analytics';
import { baseUrl, getTool, toolSchema, type ToolId } from './catalog';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';

export function ToolShell({ children, isCac = false, toolId = null }: { children: ReactNode; isCac?: boolean; toolId?: ToolId | null }) {
  const [consentNeeded, setConsentNeeded] = useState(false);
  const activeTool: ToolId | null = toolId ?? (isCac ? 'cac' : null);
  useEffect(() => {
    setConsentNeeded(!getCookieConsent());
    const selected = activeTool ? getTool(activeTool) : null;
    const undoMeta = applySeoMeta({
      title: selected?.title ?? 'Ferramentas de Growth | Cout Solutions',
      description: selected?.description ?? 'Ferramentas gratuitas da Cout Solutions para analisar aquisição, conversão e crescimento. Use seus próprios dados e transforme números em decisões melhores.',
      canonicalUrl: baseUrl + (selected?.path ?? '/ferramentas')
    });
    const undoSchema = createJsonLdScript('cout-tools-schema', toolSchema(activeTool));
    return () => { undoMeta(); undoSchema(); };
  }, [activeTool]);
  const consent = (all: boolean) => {
    try { localStorage.setItem(COOKIE_CONSENT_KEY, all ? 'all' : 'essential'); } catch { /* Calculation remains available. */ }
    updateAnalyticsConsent(all);
    if (all) configureAnalytics();
    setConsentNeeded(false);
    window.dispatchEvent(new Event('cout-tools-consent'));
  };
  return <div className="growth-app" data-analytics-ignore="true">
    <a className="growth-skip" href="#tool-main">Pular para o conteúdo</a>
    <header className="growth-header"><a className="growth-brand" href="/" aria-label="Cout Solutions — início"><img src="/logo.svg" width="32" height="32" alt="" /><span>Cout Solutions</span></a><nav aria-label="Navegação principal"><a href="/ferramentas" aria-current={!activeTool ? 'page' : undefined}>Ferramentas</a><a href="/insights">Insights</a></nav></header>
    <main id="tool-main" className="growth-main">{children}</main>
    <footer className="growth-footer"><a href="/">Cout Solutions</a><span>Growth · Technology · Intelligence</span><nav aria-label="Links do rodapé"><a href="/ferramentas">Ferramentas</a><a href="/privacy">Privacidade</a><a href="/cookies">Cookies</a><button onClick={() => setConsentNeeded(true)}>Preferências de cookies</button></nav></footer>
    {consentNeeded && <aside className="growth-consent" aria-label="Preferências de cookies"><div><strong>Sua privacidade, sua escolha.</strong><p>Com sua autorização, medimos o uso da ferramenta. Os valores do cálculo não são enviados ao Analytics. <a href="/cookies">Política de cookies</a>.</p></div><button onClick={() => consent(false)}>Apenas essenciais</button><button className="growth-button" onClick={() => consent(true)}>Aceitar análise</button></aside>}
  </div>;
}

export function Breadcrumb({ isCac = false, toolId = null }: { isCac?: boolean; toolId?: ToolId | null }) {
  const activeTool: ToolId | null = toolId ?? (isCac ? 'cac' : null);
  const selected = activeTool ? getTool(activeTool) : null;
  return <nav className="growth-breadcrumb" aria-label="Breadcrumb"><a href="/">Início</a><span aria-hidden="true">/</span>{selected ? <><a href="/ferramentas">Ferramentas</a><span aria-hidden="true">/</span><span aria-current="page">{selected.name}</span></> : <span aria-current="page">Ferramentas</span>}</nav>;
}
