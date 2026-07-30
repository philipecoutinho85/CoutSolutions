import CaseStudyPage from '../components/CaseStudyPage';

const relatedLinks = [
  { label: 'Resultados, evidências e critérios de verificação', path: '/provas-comerciais' },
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
      challenge={[
        'A página precisava coletar dados pessoais e profissionais relevantes sem depender de transcrição manual posterior. Campos com nomes divergentes ou formatos inconsistentes poderiam comprometer a leitura no CRM.',
        'Além de enviar os dados, era necessário identificar rapidamente falhas de integração. Uma submissão aparentemente concluída na interface não poderia ser tratada como sucesso sem confirmação técnica do destino.'
      ]}
      strategy={[
        'A solução adotou uma estrutura de campos compatível com a API de formulários do CRM, incluindo nome, sobrenome, e-mail, telefone, função, tempo de profissão, empresa e informação patrimonial relacionada ao processo seletivo.',
        'O envio foi implementado com validação, resposta explícita da integração e registros de diagnóstico. Assim, o fluxo separa preenchimento da página, tentativa de envio e confirmação do CRM.'
      ]}
      flow={[
        'Profissional preenche a landing page',
        'Campos são validados e padronizados',
        'API do formulário recebe a submissão',
        'Resposta e diagnóstico confirmam o status'
      ]}
      deliverables={[
        'Landing page responsiva orientada à inscrição profissional.',
        'Mapeamento dos campos da interface para as propriedades oficiais do CRM.',
        'Integração por API de formulários, sem necessidade de copiar dados manualmente.',
        'Validação dos campos obrigatórios antes do envio.',
        'Tratamento de resposta para diferenciar sucesso, rejeição e erro técnico.',
        'Logs de diagnóstico ativados para apoiar manutenção e correção.'
      ]}
      evidence={[
        'Relação documentada entre campos da página e propriedades do CRM.',
        'Identificadores de integração registrados no projeto e deliberadamente omitidos da página pública.',
        'Código do envio e do tratamento de resposta disponível no repositório privado.',
        'Logs técnicos utilizados para verificar o comportamento da integração.',
        'Estrutura da landing page e fluxo de submissão revisáveis sem acesso a dados pessoais.'
      ]}
      limitations={[
        'O case não divulga quantidade de candidatos, contratações, taxa de conclusão ou custo por inscrição.',
        'A integração técnica não garante, isoladamente, qualidade dos candidatos ou sucesso do processo seletivo.',
        'Nenhum perfil, fotografia ou informação de candidato foi usado como material de divulgação.',
        'A página pública não revela credenciais, IDs, chaves ou endpoints sensíveis.'
      ]}
      relatedLinks={relatedLinks}
      keywords={['Landing page de recrutamento', 'Integração com CRM', 'API de formulários', 'Validação de dados', 'Rastreabilidade', 'Logs de integração']}
      datePublished="2026-07-28"
      dateModified="2026-07-28"
    />
  );
}
