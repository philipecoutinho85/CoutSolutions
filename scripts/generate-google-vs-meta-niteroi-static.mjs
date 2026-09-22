import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { googleVsMetaNiteroiArticle as article } from '../src/data/googleVsMetaNiteroiArticle.mjs';

const DIST_DIR = 'dist';
const BASE_URL = 'https://www.coutsolutions.com.br';
const route = `/insights/${article.slug}`;
const canonicalUrl = `${BASE_URL}${route}`;
const esc = (v) => String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
const absolute = (v) => /^https?:\/\//i.test(v) ? v : `${BASE_URL}${v}`;
const text = (p) => typeof p === 'string' ? p : p.text;
function rich(p) {
  if (typeof p === 'string' || !p.links?.length) return esc(text(p));
  let out = '', cursor = 0;
  for (const link of p.links) {
    const pos = p.text.indexOf(link.label, cursor); if (pos < 0) continue;
    out += esc(p.text.slice(cursor, pos));
    const href = link.external ? link.path : `${BASE_URL}${link.path}`;
    out += `<a href="${esc(href)}"${link.external ? ' target="_blank" rel="noopener noreferrer external"' : ''} style="color:#fd3661;font-weight:700;text-decoration:underline;text-underline-offset:4px">${esc(link.label)}</a>`;
    cursor = pos + link.label.length;
  }
  return out + esc(p.text.slice(cursor));
}
const sectionId = (title, i) => `${title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')}-${i+1}`;
const ids = article.sections.map((section, index) => sectionId(section.title, index));
const words = [article.title, article.introduction, article.directAnswer, article.editorialPerspective, ...article.sections.flatMap(s => [s.title, ...s.paragraphs.map(text), ...(s.bullets||[])]), ...article.faqs.flatMap(f => [f.question, f.answer])].join(' ').split(/\s+/).filter(Boolean).length;
const minutes = Math.max(4, Math.ceil(words / 210));
const sections = article.sections.map((s,i) => `<section aria-labelledby="${ids[i]}" style="margin-top:52px"><h2 id="${ids[i]}" style="font-size:30px;line-height:1.2;margin:0 0 20px;color:#111827">${esc(s.title)}</h2>${s.paragraphs.map(p=>`<p style="font-size:17px;line-height:1.85;color:#292d33;margin:0 0 24px">${rich(p)}</p>`).join('')}${s.bullets?.length?`<ul style="font-size:17px;line-height:1.75;color:#292d33;padding-left:24px">${s.bullets.map(b=>`<li style="margin-bottom:10px">${esc(b)}</li>`).join('')}</ul>`:''}</section>`).join('');
const faq = `<section style="margin-top:56px"><h2 style="font-size:30px;color:#111827">Perguntas frequentes</h2>${article.faqs.map(f=>`<div style="background:#fff;border:1px solid #e5e7eb;border-radius:18px;padding:22px;margin:14px 0"><h3 style="margin:0 0 10px;color:#111827">${esc(f.question)}</h3><p style="line-height:1.75;margin:0;color:#292d33">${esc(f.answer)}</p></div>`).join('')}</section>`;
const related = `<section style="margin-top:48px;border-top:1px solid #e5e7eb;padding-top:28px"><h2 style="font-size:28px;color:#111827">Próximas leituras</h2><ul>${article.relatedLinks.map(r=>`<li style="margin:12px 0"><a href="${BASE_URL}${esc(r.path)}" style="color:#fd3661;font-weight:700">${esc(r.label)}</a></li>`).join('')}</ul></section>`;
const staticContent = `<main id="seo-static-content" style="font-family:Inter,Arial,sans-serif;background:#fafafa;color:#111827"><header style="background:#07080b;color:#fff;padding:110px 24px 54px"><div style="max-width:820px;margin:auto"><nav aria-label="Navegação estrutural" style="font-size:14px;color:#a9abb4;margin-bottom:28px"><a href="${BASE_URL}/" style="color:#a9abb4">Início</a> / <a href="${BASE_URL}/insights" style="color:#a9abb4">Insights</a></nav><p style="font-size:12px;font-weight:800;letter-spacing:.16em;color:#fd3661">${esc(article.category)} · ${esc(article.dateLabel)}</p><h1 style="font-size:clamp(36px,6vw,58px);line-height:1.08;margin:18px 0 24px">${esc(article.title)}</h1><p style="font-size:20px;line-height:1.7;color:#d1d5db">${esc(article.introduction)}</p><p style="font-size:14px;color:#a9abb4">Por <a href="${BASE_URL}/autor/philipe-coutinho" style="color:#fff">Philipe Coutinho</a> · ${minutes} min de leitura</p></div></header><div style="max-width:820px;margin:auto;padding:42px 24px 80px"><figure style="margin:0 0 34px"><img src="${esc(absolute(article.image))}" alt="${esc(article.imageAlt)}" width="1600" height="900" style="width:100%;height:auto;border-radius:24px"><figcaption style="font-size:13px;color:#6b7280;margin-top:10px">Visual editorial original da Cout Solutions: busca ativa e descoberta convergem em mensuração e oportunidade comercial.</figcaption></figure><section style="border-left:4px solid #fd3661;background:#fff;padding:24px 28px;margin-bottom:28px"><h2 style="font-size:22px;margin:0 0 12px">Resposta direta</h2><p style="font-size:18px;line-height:1.75;margin:0">${esc(article.directAnswer)}</p></section><section style="background:#fff;border:1px solid #e5e7eb;border-radius:18px;padding:22px 26px"><h2 style="font-size:20px;margin:0 0 10px">Critério editorial</h2><p style="line-height:1.75;margin:0;color:#292d33">${esc(article.editorialPerspective)}</p></section>${sections}${faq}<section style="margin-top:56px;background:#07080b;color:#fff;border-radius:24px;padding:28px"><h2 style="color:#fff">Fontes consultadas</h2><ul>${article.references.map(r=>`<li style="margin:12px 0"><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer external" style="color:#ff7894">${esc(r.label)}</a></li>`).join('')}</ul></section>${related}<section style="margin-top:48px;background:#fff;border:1px solid #e5e7eb;border-radius:24px;padding:28px"><h2 style="font-size:28px;margin:0 0 12px">Precisa definir o papel de cada canal na sua aquisição?</h2><p style="font-size:17px;line-height:1.75;color:#374151">A Cout Solutions estrutura tráfego pago, páginas, mensuração e processo de leads como partes da mesma operação.</p><a href="${BASE_URL}/trafego-pago-em-niteroi" style="display:inline-block;margin-top:8px;color:#fd3661;font-weight:800">Conheça a estrutura de tráfego pago em Niterói →</a></section></div></main>`;
const schema = {'@context':'https://schema.org','@graph':[{'@type':'BlogPosting','@id':`${canonicalUrl}#article`,headline:article.title,description:article.metaDescription,url:canonicalUrl,image:{'@type':'ImageObject',url:absolute(article.image),width:1600,height:900},datePublished:article.datePublished,dateModified:article.dateModified,inLanguage:'pt-BR',wordCount:words,timeRequired:`PT${minutes}M`,articleSection:article.category,keywords:article.keywords,author:{'@type':'Person',name:'Philipe Coutinho',url:`${BASE_URL}/autor/philipe-coutinho`},publisher:{'@type':'Organization',name:'Cout Solutions',url:`${BASE_URL}/`},citation:article.references.map(r=>r.url),mainEntityOfPage:{'@id':`${canonicalUrl}#webpage`}},{'@type':'WebPage','@id':`${canonicalUrl}#webpage`,url:canonicalUrl,name:article.title,description:article.metaDescription,inLanguage:'pt-BR',breadcrumb:{'@id':`${canonicalUrl}#breadcrumb`}},{'@type':'BreadcrumbList','@id':`${canonicalUrl}#breadcrumb`,itemListElement:[{'@type':'ListItem',position:1,name:'Início',item:`${BASE_URL}/`},{'@type':'ListItem',position:2,name:'Insights',item:`${BASE_URL}/insights`},{'@type':'ListItem',position:3,name:article.title,item:canonicalUrl}]}]};
let html = await readFile(join(DIST_DIR,'index.html'),'utf8');
const replace = (pattern,value) => { html = html.replace(pattern,value); };
replace(/<title>.*?<\/title>/s,`<title>${esc(article.metaTitle)}</title>`);
replace(/<meta name="description" content=".*?"\s*\/>/s,`<meta name="description" content="${esc(article.metaDescription)}" />`);
replace(/<link rel="canonical" href=".*?"\s*\/>/s,`<link rel="canonical" href="${canonicalUrl}" />`);
replace(/<meta property="og:title" content=".*?"\s*\/>/s,`<meta property="og:title" content="${esc(article.metaTitle)}" />`);
replace(/<meta property="og:description" content=".*?"\s*\/>/s,`<meta property="og:description" content="${esc(article.metaDescription)}" />`);
replace(/<meta property="og:url" content=".*?"\s*\/>/s,`<meta property="og:url" content="${canonicalUrl}" />`);
replace(/<meta property="og:image" content=".*?"\s*\/>/s,`<meta property="og:image" content="${absolute(article.image)}" />`);
replace(/<div id="root"><\/div>/s,`<div id="root">${staticContent}</div>`);
html = html.replace('</head>',`<script id="seo-static-route-schema" data-route="${route}" type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script></head>`);
const target = join(DIST_DIR,route.replace(/^\//,''),'index.html'); await mkdir(dirname(target),{recursive:true}); await writeFile(target,html,'utf8');
const sitemapPath = join(DIST_DIR,'sitemap.xml'); let sitemap = await readFile(sitemapPath,'utf8'); if (!sitemap.includes(canonicalUrl)) sitemap = sitemap.replace('</urlset>',`  <url><loc>${canonicalUrl}</loc><lastmod>2026-09-22</lastmod><changefreq>monthly</changefreq><priority>0.85</priority></url>\n</urlset>`); await writeFile(sitemapPath,sitemap,'utf8');
console.log(`Generated static article: ${route}`);
