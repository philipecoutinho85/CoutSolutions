import { useEffect, useState, type ReactNode } from 'react';
import { COOKIE_CONSENT_KEY, configureAnalytics, getCookieConsent, updateAnalyticsConsent } from '../lib/analytics';
import { baseUrl, cacPath, toolSchema, toolsCatalog } from './catalog';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';

export function ToolShell({ children, isCac = false }: { children: ReactNode; isCac?: boolean }) {
  const [consentNeeded, setConsentNeeded] = useState(false);
  useEffect(() => {
    setConsentNeeded(!getCookieConsent());
    const undoMeta = applySeoMeta({ title: isCac ? toolsCatalog[0].title : 'Ferramentas de Growth | Cout Solutions', description: isCac ? toolsCatalog[0].description : 'Ferramentas gratuitas da Cout Solutions para analisar aquisição, conversão e crescimento. Comece pela calculadora de CAC e simule suas metas.', canonicalUrl: baseUrl + (isCac ? cacPath : '/ferramentas') });
    const undoSchema = createJsonLdScript('cout-tools-schema', toolSchema(isCac));
    return () => { undoMeta(); undoSchema(); };
  }, [isCac]);
  const consent = (all: boolean) => {
    try { localStorage.setItem(COOKIE_CONSENT_KEY, all ? 'all' : 'essential'); } catch { /* Calculation remains available. */ }
    updateAnalyticsConsent(all);
    if (all) configureAnalytics();
    setConsentNeeded(false);
    window.dispatchEvent(new Event('cout-tools-consent'));
  };
  return <div className="growth-app" data-analytics-ignore="true">
    <a className="growth-skip" href="#tool-main">Pular para o conteúdo</a>
    <header className="growth-header"><a className="growth-brand" href="/" aria-label="Cout Solutions — início"><img src="/logo.svg" width="32" height="32" alt="" /><span>Cout Solutions</span></a><nav aria-label="Navegação principal"><a href="/ferramentas" aria-current={!isCac ? 'page' : undefined}>Ferramentas</a><a href="/insights">Insights</a></nav></header>
    <main id="tool-main" className="growth-main">{children}</main>
    <footer className="growth-footer"><a href="/">Cout Solutions</a><span>Growth · Technology · Intelligence</span><nav aria-label="Links do rodapé"><a href="/ferramentas">Ferramentas</a><a href="/privacy">Privacidade</a><a href="/cookies">Cookies</a><button onClick={() => setConsentNeeded(true)}>Preferências de cookies</button></nav></footer>
    {consentNeeded && <aside className="growth-consent" aria-label="Preferências de cookies"><div><strong>Sua privacidade, sua escolha.</strong><p>Com sua autorização, medimos o uso da ferramenta. Os valores do cálculo não são enviados ao Analytics. <a href="/cookies">Política de cookies</a>.</p></div><button onClick={() => consent(false)}>Apenas essenciais</button><button className="growth-button" onClick={() => consent(true)}>Aceitar análise</button></aside>}
  </div>;
}
export function Breadcrumb({ isCac = false }: { isCac?: boolean }) {
  return <nav className="growth-breadcrumb" aria-label="Breadcrumb"><a href="/">Início</a><span aria-hidden="true">/</span>{isCac ? <><a href="/ferramentas">Ferramentas</a><span aria-hidden="true">/</span><span aria-current="page">Calculadora de CAC</span></> : <span aria-current="page">Ferramentas</span>}</nav>;
}
