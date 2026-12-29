import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { applySeoMeta, createJsonLdScript, restoreDefaultSeoMeta, useSeoEffect } from '../lib/seoMeta';
import type { CommercialCase } from '../data/commercialCases';
import '../styles/commercial-cases.css';

export default function CommercialCasePage({project:p}: {project:CommercialCase}) {
  const canonicalUrl=`https://www.coutsolutions.com.br/cases/${p.slug}`;
  useSeoEffect(()=>{
    const clean=applySeoMeta({title:`${p.title} | Cout Solutions`,description:p.description,canonicalUrl,ogImage:p.logo ? `https://www.coutsolutions.com.br${p.logo}` : 'https://www.coutsolutions.com.br/logo.svg',ogType:'article'});
    const schema=createJsonLdScript(`json-ld-commercial-${p.slug}`,{'@context':'https://schema.org','@graph':[
      {'@type':'WebPage','@id':`${canonicalUrl}#webpage`,url:canonicalUrl,name:p.title,description:p.description,inLanguage:'pt-BR',isPartOf:{'@id':'https://www.coutsolutions.com.br/#website'},breadcrumb:{'@id':`${canonicalUrl}#breadcrumb`}},
      {'@type':'Article','@id':`${canonicalUrl}#article`,headline:p.title,description:p.description,url:canonicalUrl,inLanguage:'pt-BR',...(p.logo ? {image:`https://www.coutsolutions.com.br${p.logo}`} : {}),author:{'@type':'Organization','@id':'https://www.coutsolutions.com.br/#organization',name:'Cout Solutions'},publisher:{'@id':'https://www.coutsolutions.com.br/#organization'},mainEntityOfPage:{'@id':`${canonicalUrl}#webpage`},about:{'@type':'WebSite',name:p.name,...(p.url ? {url:p.url} : {})}},
      {'@type':'BreadcrumbList','@id':`${canonicalUrl}#breadcrumb`,itemListElement:[{ '@type':'ListItem',position:1,name:'Início',item:'https://www.coutsolutions.com.br/'},{'@type':'ListItem',position:2,name:'Cases',item:'https://www.coutsolutions.com.br/cases'},{'@type':'ListItem',position:3,name:p.name,item:canonicalUrl}]}
    ]});
    return()=>{schema();clean();restoreDefaultSeoMeta();};
  },[p,canonicalUrl]);
  return <article className="internal-template commercial-case">
    <header className="cc-wrap cc-header">
      <nav aria-label="Breadcrumb" className="cc-breadcrumb"><Link to="/">Início</Link><span aria-hidden="true">/</span><Link to="/cases">Cases</Link><span aria-hidden="true">/</span><span aria-current="page">{p.name}</span></nav>
      <p className="cc-kicker">Projeto real · {p.sector}</p>
      <h1>{p.title}</h1><p className="cc-intro">{p.intro}</p>
      <dl className="cc-facts"><div><dt>Desenvolvimento</dt><dd>Cout Solutions</dd></div><div><dt>Tipo de projeto</dt><dd>{p.status}</dd></div><div><dt>Contexto</dt><dd>{p.sector}</dd></div></dl>
      {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="cc-external">Visitar site do projeto <ArrowUpRight size={18}/><span className="sr-only"> (abre em nova aba)</span></a>}
    </header>
    {p.logo && <figure className="cc-wrap cc-capture cc-logo"><img src={p.logo} alt={`Logotipo de ${p.name}`} fetchPriority="high" decoding="async"/><figcaption>Identidade visual de {p.name}.</figcaption></figure>}
    <div className="cc-wrap cc-body">
      <section className="cc-editorial"><p className="cc-kicker">01 / Contexto</p><div><h2>Um site conectado ao negócio.</h2><p>{p.context}</p><p>Este projeto integra o portfólio da Cout Solutions em desenvolvimento de sites e plataformas digitais.</p></div></section>
      {p.observed.length > 0 && <section className="cc-editorial"><p className="cc-kicker">{p.url ? '02 / Projeto publicado' : '02 / Escopo documentado'}</p><div><h2>{p.url ? 'O que pode ser visto no site.' : 'O que foi desenvolvido.'}</h2><ul>{p.observed.map(s=><li key={s}>{s}</li>)}</ul><p>{p.takeaway}</p></div></section>}
      <section className="cc-status"><p className="cc-kicker">03 / O projeto</p><h2>{p.status}</h2><p>{p.scope}</p></section>
      <section className="cc-editorial"><p className="cc-kicker">04 / Desenvolvimento</p><div><h2>Um projeto da Cout Solutions.</h2><p>{p.credit}</p></div></section>
      <section className="cc-editorial"><p className="cc-kicker">05 / Próximo projeto</p><div><h2>Da experiência à sua presença digital.</h2><p>Para planejar uma presença digital com informações claras, navegação e contato, conheça nosso serviço de <Link to="/criacao-de-sites-em-niteroi">criação de sites em Niterói</Link>.</p><p>Se o desafio também envolve aquisição, conteúdo e integração comercial, veja a atuação da Cout Solutions como <Link to="/agencia-de-marketing-em-niteroi">agência de marketing digital em Niterói</Link>. O escopo é definido a partir das necessidades de cada negócio.</p><Link className="cc-external" to="/#contact">Conversar sobre meu projeto <ArrowRight size={18}/></Link></div></section>
      <nav aria-label="Outros cases" className="cc-next"><Link to="/cases">← Todos os cases</Link><Link to={`/cases/${p.otherSlug}`}>Conhecer {p.otherName} <ArrowRight size={18}/></Link></nav>
    </div>
  </article>;
}
