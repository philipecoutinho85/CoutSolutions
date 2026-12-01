import CaseStudyPage from '../components/CaseStudyPage';
import { caseEvidence } from '../data/agencyCaseEvidence.js';

const relatedLinks = [
  { label: 'Agência de marketing em Niterói: serviços e diagnóstico', path: '/agencia-de-marketing-em-niteroi' },
  { label: 'Todos os cases', path: '/cases' },
  { label: 'Criação de sites e landing pages', path: '/servicos/criacao-de-sites' },
  { label: 'Automação com inteligência artificial', path: '/servicos/automacao-com-ia' },
  { label: 'Site institucional ou landing page', path: '/insights/site-institucional-ou-landing-page' },
  { label: 'Case de rastreamento de origem', path: '/cases/funil-digital-rastreamento-origem' }
];

export default function CaseLandingCrm() {
  return (
    <CaseStudyPage
      slug="landing-page-integrada-crm"
      title="Landing page de recrutamento integrada ao CRM"
      metaDescription="Case anonimizado de landing page de recrutamento integrada à API de formulários do CRM, com campos padronizados, validação, rastreabilidade e logs de diagnóstico."
      eyebrow="Case anonimizado"
      summary="Uma operação de recrutamento precisava transformar uma página de inscrição em uma entrada confiável para o CRM, preservando dados profissionais, padronização de campos e capacidade de diagnóstico."
      sector="Recrutamento e expansão comercial"
      confidentialityNote="A identidade da empresa, o identificador do formulário, o portal do CRM e os dados dos candidatos não são exibidos. O conteúdo público descreve apenas o escopo técnico executado."
      challenge={caseEvidence[1].challenge}
      strategy={caseEvidence[1].strategy}
      flow={caseEvidence[1].flow}
      deliverables={caseEvidence[1].deliverables}
      evidence={caseEvidence[1].evidence}
      limitations={caseEvidence[1].limitations}
      relatedLinks={relatedLinks}
      keywords={['Landing page de recrutamento', 'Integração com CRM', 'API de formulários', 'Validação de dados', 'Rastreabilidade', 'Logs de integração']}
      datePublished="2026-07-28"
      dateModified="2026-07-28"
    />
  );
}
