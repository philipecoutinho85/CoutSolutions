import { Breadcrumb, ToolShell } from './ToolShell';
import { toolsCatalog } from './catalog';

export default function ToolsHub() {
  return <ToolShell>
    <Breadcrumb />
    <header className="growth-intro">
      <p className="growth-eyebrow">COUT GROWTH LAB</p>
      <h1>Ferramentas para entender<br />seu crescimento.</h1>
      <p>Transforme números de marketing e vendas em decisões mais claras. Calcule aquisição, simule o funil e planeje metas com seus próprios dados, sem cadastro para começar.</p>
    </header>

    <section className="growth-tool-list" aria-label="Ferramentas disponíveis">
      {toolsCatalog.map((tool, index) => (
        <a className="growth-card growth-tool-card" href={tool.path} key={tool.id}>
          <span className="growth-eyebrow">{String(index + 1).padStart(2, '0')} / {tool.category} <span>GRATUITA</span></span>
          <h2>{tool.name}</h2>
          <p>{tool.summary}</p>
          <span className="growth-tool-cta">{tool.cta} <span aria-hidden="true">↗</span></span>
        </a>
      ))}
    </section>

    <section className="growth-hub-note">
      <h2>Aquisição → Conversão → Comercial → Receita</h2>
      <p>O crescimento pode perder eficiência em qualquer etapa. As ferramentas da Cout organizam a matemática para você investigar a jornada completa sem confundir projeção com garantia de resultado.</p>
      <a href="/insights">Aprofunde a leitura nos Insights da Cout →</a>
    </section>
  </ToolShell>;
}
