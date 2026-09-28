import CaseStudyPage from '../components/CaseStudyPage';

const relatedLinks = [
  { label: 'Resultados, evidências e critérios de verificação', path: '/provas-comerciais' },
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
      challenge={[
        'A operação possuía três jornadas de captação com objetivos e origens diferentes. Sem uma estrutura comum, havia risco de misturar registros, perder parâmetros de campanha e gerar retrabalho na conferência dos leads.',
        'Também era necessário impedir que etapas intermediárias do questionário fossem tratadas como conversão final. O CRM deveria receber apenas o evento concluído, acompanhado do contexto necessário para leitura comercial.'
      ]}
      strategy={[
        'A solução foi organizada em torno de um payload único, com identificador do lead, origem, parâmetros UTM, página de entrada, consentimento, dados de qualificação e status de integração.',
        'O webhook passou a receber somente a conclusão da jornada. Em seguida, regras condicionais separavam os registros por origem, gravavam cada fluxo na aba correspondente e preparavam o envio final ao CRM.'
      ]}
      flow={[
        'Lead entra por uma das três páginas',
        'Formulário consolida dados e origem',
        'Webhook valida a submissão final',
        'Automação roteia para planilha e CRM'
      ]}
      deliverables={[
        'Três jornadas de captação com identificação explícita de origem.',
        'Estrutura padronizada com 34 campos para dados, UTMs, status, consentimento e diagnóstico de integração.',
        'Envio único ao webhook após a conclusão, evitando tratar respostas intermediárias como lead final.',
        'Roteamento condicional para abas distintas da planilha conforme a origem.',
        'Preparação do evento final para o CRM, preservando identificador, contexto e status.',
        'Campos de resposta e erro para facilitar diagnóstico operacional.'
      ]}
      evidence={[
        'Mapa dos 34 campos utilizados no payload final.',
        'Regras documentadas de separação por origem.',
        'Endereços de webhook e lógica de submissão final registrados no projeto, mantidos fora da página pública.',
        'Estrutura de status para planilha, automação e CRM.',
        'Código das páginas e do envio disponível no repositório privado do projeto.'
      ]}
      limitations={[
        'O case não divulga volume de leads, taxa de conversão, receita ou retorno sobre investimento.',
        'Não se afirma que a automação eliminou integralmente falhas humanas ou operacionais.',
        'A imagem de capa é uma representação editorial aprovada e não constitui registro documental do cliente ou da operação.',
        'Os benefícios descritos correspondem à organização técnica entregue, não a uma promessa de desempenho futuro.'
      ]}
      relatedLinks={relatedLinks}
      keywords={['Rastreamento de origem', 'UTM', 'Landing pages', 'Webhook', 'Automação de leads', 'CRM', 'Google Sheets']}
      datePublished="2026-07-28"
      dateModified="2026-07-28"
    />
  );
}