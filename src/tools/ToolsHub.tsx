import { Breadcrumb, ToolShell } from './ToolShell';
import { toolsCatalog } from './catalog';

export default function ToolsHub() {
  return <ToolShell><Breadcrumb />
    <header className="growth-intro"><p className="growth-eyebrow">COUT GROWTH TOOLS</p><h1>Ferramentas para entender<br />seu crescimento.</h1><p>Transforme os números da operação em perguntas melhores sobre aquisição, conversão e receita. Comece sem cadastro.</p></header>
    <section className="growth-tool-list" aria-label="Ferramentas disponíveis">{toolsCatalog.map(tool => <a className="growth-card growth-tool-card" href={tool.path} key={tool.id}><span className="growth-eyebrow">{tool.eyebrow} <span>GRATUITA</span></span><h2>{tool.name}</h2><p>{tool.shortDescription}</p><span className="growth-tool-cta">{tool.cta} <span aria-hidden="true">↗</span></span></a>)}</section>
    <section className="growth-hub-note"><h2>Aquisição → Conversão → Comercial → Receita</h2><p>O crescimento pode perder eficiência em qualquer etapa. Estas ferramentas ajudam a organizar os dados para investigar a jornada completa, sem substituir o contexto do seu negócio.</p><a href="/insights">Aprofunde a leitura nos Insights da Cout →</a></section>
  </ToolShell>;
}
