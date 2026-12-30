import { newsletterMarkup } from '../public/newsletter-capture-markup.js';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import type { ComponentType } from 'react';
import { captureSeoSnapshot } from '../src/lib/seoMeta';
import About from '../src/pages/AboutCoutSolutions';
import Author from '../src/pages/PhilipeCoutinhoAuthor';
import Sites from '../src/pages/SitesService';
import Seo from '../src/pages/SeoService';
import Traffic from '../src/pages/TrafficService';
import Automation from '../src/pages/AutomationService';
import Mobile from '../src/pages/MobileAppsService';
import Cloud from '../src/pages/CloudService';
import SaoGoncalo from '../src/pages/MarketingSaoGoncalo';
import Marica from '../src/pages/MarketingMarica';
import Rio from '../src/pages/MarketingRioDeJaneiro';
import Petropolis from '../src/pages/MarketingPetropolis';
import Teresopolis from '../src/pages/MarketingTeresopolis';
import Clinics from '../src/pages/MarketingClinicas';
import Lawyers from '../src/pages/MarketingAdvogados';
import LocalSeo from '../src/pages/SeoNiteroi';
import LocalTraffic from '../src/pages/TrafegoPagoNiteroi';
import Insights from '../src/pages/Insights';
import Editorial from '../src/pages/EditorialArticleRoute';
import CaseWagnerMoraes from '../src/pages/CaseWagnerMoraes';
import CaseFernandesLopes from '../src/pages/CaseFernandesLopes';
import CaseNatalieBarbosa from '../src/pages/CaseNatalieBarbosa';
import CaseTooClean from '../src/pages/CaseTooClean';
import CaseCasaNiteroi from '../src/pages/CaseCasaNiteroi';
import CaseRaizToken from '../src/pages/CaseRaizToken';
import CasePascualSaude from '../src/pages/CasePascualSaude';
import CasePodologyBrasil from '../src/pages/CasePodologyBrasil';
import MarketingNiteroi from '../src/pages/MarketingNiteroi';
import CriacaoDeSitesNiteroi from '../src/pages/CriacaoDeSitesNiteroiPriority';
import Cases from '../src/pages/Cases';
import CaseLeadOrigin from '../src/pages/CaseLeadOrigin';
import CaseLandingCrm from '../src/pages/CaseLandingCrm';

const routes: Record<string, [ComponentType, string]> = {
  '/agencia-de-marketing-em-niteroi': [MarketingNiteroi, 'MarketingNiteroi'],
  '/criacao-de-sites-em-niteroi': [CriacaoDeSitesNiteroi, 'CriacaoDeSitesNiteroiPriority'],
  '/insights': [Insights, 'Insights'],
  '/cases': [Cases, 'Cases'],
  '/cases/wagner-moraes': [CaseWagnerMoraes, 'CaseWagnerMoraes'],
  '/cases/fernandes-lopes': [CaseFernandesLopes, 'CaseFernandesLopes'],
  '/cases/natalie-barbosa': [CaseNatalieBarbosa, 'CaseNatalieBarbosa'],
  '/cases/too-clean': [CaseTooClean, 'CaseTooClean'],
  '/cases/casa-niteroi': [CaseCasaNiteroi, 'CaseCasaNiteroi'],
  '/cases/raiz-token': [CaseRaizToken, 'CaseRaizToken'],
  '/cases/pascual-saude': [CasePascualSaude, 'CasePascualSaude'],
  '/cases/podology-brasil': [CasePodologyBrasil, 'CasePodologyBrasil'],
  '/cases/funil-digital-rastreamento-origem': [CaseLeadOrigin, 'CaseLeadOrigin'],
  '/cases/landing-page-integrada-crm': [CaseLandingCrm, 'CaseLandingCrm'],
  '/sobre-a-cout-solutions': [About, 'AboutCoutSolutions'],
  '/autor/philipe-coutinho': [Author, 'PhilipeCoutinhoAuthor'],
  '/servicos/criacao-de-sites': [Sites, 'SitesService'],
  '/servicos/seo': [Seo, 'SeoService'],
  '/servicos/trafego-pago': [Traffic, 'TrafficService'],
  '/servicos/automacao-com-ia': [Automation, 'AutomationService'],
  '/servicos/aplicativos-mobile': [Mobile, 'MobileAppsService'],
  '/servicos/solucoes-em-nuvem': [Cloud, 'CloudService'],
  '/agencia-de-marketing-em-sao-goncalo': [SaoGoncalo, 'MarketingSaoGoncalo'],
  '/agencia-de-marketing-em-marica': [Marica, 'MarketingMarica'],
  '/agencia-de-marketing-no-rio-de-janeiro': [Rio, 'MarketingRioDeJaneiro'],
  '/agencia-de-marketing-em-petropolis': [Petropolis, 'MarketingPetropolis'],
  '/agencia-de-marketing-em-teresopolis': [Teresopolis, 'MarketingTeresopolis'],
  '/nichos/marketing-para-clinicas': [Clinics, 'MarketingClinicas'],
  '/marketing-para-advogados': [Lawyers, 'MarketingAdvogados'],
  '/seo-em-niteroi': [LocalSeo, 'SeoNiteroi'],
  '/trafego-pago-em-niteroi': [LocalTraffic, 'TrafegoPagoNiteroi'],
};
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
for (const match of sitemap.matchAll(/<loc>https:\/\/www\.coutsolutions\.com\.br(\/insights\/[^<]+)<\/loc>/g)) {
  // This independently published static document has no React root or client entry.
  if (match[1] !== '/insights/quanto-custa-agencia-de-marketing-niteroi') routes[match[1]] = [Editorial, 'EditorialArticleRoute'];
}
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (s: string) => s.replace(/<[^>]*>/g, '').replace(/&(?:amp|lt|gt|quot|#x27|#39);/g, part => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'"
}[part] ?? part)).replace(/\s+/g, ' ').trim();
const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
function cssFor(key: string, visited = new Set<string>()): string[] {
  if (visited.has(key)) return [];
  visited.add(key);
  const entry = manifest[key];
  if (!entry) return [];
  return [...(entry.css ?? []), ...(entry.imports ?? []).flatMap((path: string) => cssFor(path, visited))];
}
function setMeta(html: string, attr: string, name: string, value: string) {
  const tag = `<meta ${attr}="${name}" content="${escape(value)}" />`;
  const regex = new RegExp(`<meta\\b(?=[^>]*\\b${attr}="${name}")[^>]*>`, 'g');
  return regex.test(html) ? html.replace(regex, () => tag) : html.replace('</head>', () => `    ${tag}\n  </head>`);
}
const faqOnly = process.argv.includes("--faq-only");
const faqFailures: string[] = [];
for (const [route, [Page, moduleName]] of Object.entries(routes)) {
  const path = `dist${route}/index.html`;
  // New commercial cases reuse the established shell; content, metadata and graph
  // are rendered below from the same component used by the browser.
  const commercial = ['/cases/pascual-saude', '/cases/podology-brasil', '/cases/raiz-token', '/cases/casa-niteroi', '/cases/wagner-moraes', '/cases/fernandes-lopes', '/cases/natalie-barbosa', '/cases/too-clean'].includes(route);
  let original = commercial
    ? (await readFile('dist/cases/landing-page-integrada-crm/index.html', 'utf8')).replaceAll('/cases/landing-page-integrada-crm', route)
    : await readFile(path, 'utf8');
  if (commercial) await mkdir(`dist${route}`, { recursive: true });
  const renderPage = () => renderToStaticMarkup(
    <StaticRouter location={route}><Routes><Route path={route.startsWith('/insights/') ? '/insights/:id' : route} element={<Page />} /></Routes></StaticRouter>
  );
  const { html: renderedHtml, meta, schema } = captureSeoSnapshot(renderPage);
  let html = renderedHtml;
  // The existing newsletter script replaces this CTA after loading. Use its
  // exact shared markup initially, while leaving its submit handler untouched.
  if (route.startsWith('/insights/')) {
    const heading = 'Precisa transformar análise em decisão?';
    const at = html.indexOf(heading);
    if (at !== -1) {
      const start = html.lastIndexOf('<section', at);
      const end = html.indexOf('</section>', at) + '</section>'.length;
      if (start < 0 || end < at) throw new Error(`Newsletter target missing: ${route}`);
      const title = plain(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? 'Insight Cout Solutions');
      const style = 'margin-top:32px;border:1px solid rgba(253,54,97,.28);background:linear-gradient(135deg,#020617 0%,#0f172a 58%,#111827 100%);border-radius:24px;padding:28px;color:#fff;box-shadow:0 24px 70px rgba(15,23,42,.16)';
      // Without JS the form must not fall back to GET and expose personal data.
      const markup = newsletterMarkup(title, route).replace('<button type="submit"', '<button type="submit" disabled');
      html = html.slice(0, start) + `<section id="cout-newsletter-capture" aria-labelledby="cout-newsletter-capture-title" style="${style}">${markup}</section>` + html.slice(end);
    }
  }
  const graph = schema as { '@graph'?: { '@type': string, mainEntity?: { name: string, acceptedAnswer: { text: string } }[] }[], '@type': string, mainEntity?: {name: string, acceptedAnswer: {text: string}}[] };
  const faqs = (graph['@graph'] ?? [graph]).filter(node => node['@type'] === 'FAQPage').flatMap(node => node.mainEntity ?? []);
  if (faqs.length) {
    const normalText = plain(renderPage());
    const missing = faqs.filter(faq => !normalText.includes(faq.name) || !normalText.includes(faq.acceptedAnswer.text));
    console.log(`${missing.length ? 'FAIL' : 'PASS'} normal FAQ: ${route} — ${faqs.length - missing.length}/${faqs.length}`);
    if (missing.length) faqFailures.push(`${route}: ${missing.map(faq => faq.name).join('; ')}`);
  }
  if (faqOnly) continue;
  const canonical = original.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
  if (canonical !== meta.canonicalUrl) throw new Error(`Canonical change refused: ${route}: ${canonical} vs ${meta.canonicalUrl}`);
  const root = /<main id="seo-static-content"[^>]*>[\s\S]*?<\/main>/;
  const wrapper = /<main\b/.test(html) && route === '/cases' ? 'div' : 'main';
  if (!root.test(original) || (html.match(/<h1\b/g) ?? []).length !== 1 || (wrapper === 'main' && /<main\b/.test(html))) {
    throw new Error(`Unexpected static/React structure at ${route}`);
  }
  // The existing route CSS is included before JS to keep the fallback readable.
  const styles = [...new Set(cssFor(`src/pages/${moduleName}.tsx`))].filter(file => !original.includes(`href="/${file}"`));
  original = original.replace('</head>', () => styles.map(file => `    <link rel="stylesheet" href="/${file}" />\n`).join('') + '</head>');
  // Start fetching the selected lazy route while HTML is parsed, avoiding a
  // main-bundle -> route -> shared-component waterfall on mobile.
  const routeFiles = new Set<string>();
  function preloadRoute(key: string) {
    const entry = manifest[key];
    if (!entry || routeFiles.has(entry.file)) return;
    routeFiles.add(entry.file);
    for (const imported of entry.imports ?? []) preloadRoute(imported);
  }
  preloadRoute(`src/pages/${moduleName}.tsx`);
  for (const file of routeFiles) if (!original.includes(`href="/${file}"`)) original = original.replace('</head>', `<link rel="modulepreload" href="/${file}" crossorigin /></head>`);
  // The page's initial content is now derived from the actual React component.
  original = original.replace(root, () => `<${wrapper} id="seo-static-content" class="flex flex-1 flex-col internal-page-main">${html}</${wrapper}>`);
  // Motion-only reveals must stay readable without JavaScript.
  original = original.replace('</head>', '<style id="seo-static-visibility">#seo-static-content [data-reveal]{opacity:1!important;transform:none!important}#seo-static-content [style*="opacity:0"]{opacity:1!important;transform:none!important;height:auto!important}</style></head>');
  original = original.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(meta.title)}</title>`);
  for (const [attr,name,value] of [
    ['name','description',meta.description], ['name','robots',meta.robots],
    ['property','og:title',meta.title], ['property','og:description',meta.description],
    ['property','og:type',meta.ogType], ['property','og:url',meta.canonicalUrl], ['name','twitter:title',meta.title],
    ['name','twitter:description',meta.description], ['property','og:image',meta.ogImage],
    ['name','twitter:image',meta.ogImage],
  ]) if (value) original = setMeta(original, attr!, name!, value);
  const schemaPattern = /<script\b[^>]*id="seo-static-route-schema"[^>]*>[\s\S]*?<\/script>/g;
  const previousGraph = original.match(schemaPattern);
  if (previousGraph?.length !== 1) throw new Error(`Expected one existing static graph: ${route}`);
  const oldGraph = JSON.parse(previousGraph[0].replace(/^<script[^>]*>|<\/script>$/g, '')) as { '@graph'?: Record<string, unknown>[], '@type'?: string };
  const newGraph = schema as { '@graph'?: Record<string, unknown>[], '@type'?: string };
  const types = (graph: typeof oldGraph) => (graph['@graph'] ?? [graph]).map(node => node['@type']);
  const nodes = newGraph['@graph'] ?? [newGraph];
  const nodeIds = nodes.map(node => (node as Record<string, unknown>)['@id']).filter(Boolean);
  if (new Set(nodeIds).size !== nodeIds.length) throw new Error(`Duplicate graph IDs: ${route}`);
  const text = plain(html);
  for (const node of nodes) {
    if (node['@type'] !== 'FAQPage') continue;
    const faqs = (node as { mainEntity?: {name: string, acceptedAnswer: {text: string}}[] }).mainEntity ?? [];
    for (const faq of faqs) if (!text.includes(faq.name) || !text.includes(faq.acceptedAnswer.text)) {
      throw new Error(`FAQ schema not backed by React content: ${route}: ${faq.name}`);
    }
  }
  const lost = types(oldGraph).filter(type => !types(newGraph).includes(type));
  if (lost.length) throw new Error(`Schema type change at ${route}: ${lost.join(', ')}`);
  original = original.replace(schemaPattern, () => `<script id="seo-static-route-schema" data-route="${route}" type="application/ld+json">${json(schema)}</script>`);
  await writeFile(path, original);
  console.log(`PASS parity: ${route} — shared React content, metadata and schema`);
}

if (faqFailures.length) throw new Error("FAQ absent outside snapshot:\n" + faqFailures.join("\n"));
