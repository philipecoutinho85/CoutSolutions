import CaseStudyPage from '../components/CaseStudyPage';
import { caseEvidence } from '../data/agencyCaseEvidence.js';

const relatedLinks = [
  { label: 'Agência de marketing em Niterói: serviços e diagnóstico', path: '/agencia-de-marketing-em-niteroi' },
  { label: 'Todos os cases', path: '/cases' },
  { label: 'Automação com inteligência artificial', path: '/servicos/automacao-com-ia' },
  { label: 'Como qualificar leads e identificar oportunidades reais', path: '/insights/como-qualificar-leads' },
  { label: 'Como medir se um site gera oportunidades', path: '/insights/como-medir-site-gera-oportunidades' },
  { label: 'Criação de sites profissionais', path: '/servicos/criacao-de-sites' },
  { label: 'Outro case de integração com CRM', path: '/cases/landing-page-integrada-crm' }
];

export default function CaseLeadOrigin() {
  return (
    <CaseStudyPage
      slug="funil-digital-rastreamento-origem"
      title="Funil digital com rastreamento de origem e roteamento de leads"
      metaDescription="Case anonimizado de funil digital com três jornadas de captação, payload padronizado, UTMs, webhook, roteamento por origem, planilha e integração com CRM."
      eyebrow="Case anonimizado"
      summary="Uma operação com diferentes páginas de captação precisava preservar a origem de cada lead, evitar registros fragmentados e encaminhar somente a submissão final para os destinos corretos."
      sector="Captação e planejamento financeiro"
      confidentialityNote="O nome da operação, as URLs privadas, identificadores de integração e dados dos leads foram omitidos. O case descreve exclusivamente a arquitetura e as entregas que podem ser verificadas sem expor o cliente."
      heroImage="/cases/case-01-funil-digital.webp"
      heroImageAlt="Estação de trabalho genérica com site em tons verde e azul-petróleo, painel de desempenho e mapa de estratégia digital"
      heroImageCaption="Representação editorial aprovada do contexto do projeto. A imagem não retrata cliente, equipe, escritório ou interface real."
      challenge={caseEvidence[0].challenge}
      strategy={caseEvidence[0].strategy}
      flow={caseEvidence[0].flow}
      deliverables={caseEvidence[0].deliverables}
      evidence={caseEvidence[0].evidence}
      limitations={caseEvidence[0].limitations}
      relatedLinks={relatedLinks}
      keywords={['Rastreamento de origem', 'UTM', 'Landing pages', 'Webhook', 'Automação de leads', 'CRM', 'Google Sheets']}
      datePublished="2026-07-28"
      dateModified="2026-07-28"
    />
  );
}