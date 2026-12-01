// Conteúdo já publicado nos dois estudos anonimizados; fonte compartilhada pelo React e pelo HTML inicial.
export const caseEvidence = [
  {
    "slug": "funil-digital-rastreamento-origem",
    "title": "Funil digital com rastreamento de origem e roteamento de leads",
    "summary": "Uma operação com diferentes páginas de captação precisava preservar a origem de cada lead, evitar registros fragmentados e encaminhar somente a submissão final para os destinos corretos.",
    "sector": "Captação e planejamento financeiro",
    "confidentialityNote": "O nome da operação, as URLs privadas, identificadores de integração e dados dos leads foram omitidos. O case descreve exclusivamente a arquitetura e as entregas que podem ser verificadas sem expor o cliente.",
    "challenge": [
      "A operação possuía três jornadas de captação com objetivos e origens diferentes. Sem uma estrutura comum, havia risco de misturar registros, perder parâmetros de campanha e gerar retrabalho na conferência dos leads.",
      "Também era necessário impedir que etapas intermediárias do questionário fossem tratadas como conversão final. O CRM deveria receber apenas o evento concluído, acompanhado do contexto necessário para leitura comercial."
    ],
    "strategy": [
      "A solução foi organizada em torno de um payload único, com identificador do lead, origem, parâmetros UTM, página de entrada, consentimento, dados de qualificação e status de integração.",
      "O webhook passou a receber somente a conclusão da jornada. Em seguida, regras condicionais separavam os registros por origem, gravavam cada fluxo na aba correspondente e preparavam o envio final ao CRM."
    ],
    "flow": [
      "Lead entra por uma das três páginas",
      "Formulário consolida dados e origem",
      "Webhook valida a submissão final",
      "Automação roteia para planilha e CRM"
    ],
    "deliverables": [
      "Três jornadas de captação com identificação explícita de origem.",
      "Estrutura padronizada com 34 campos para dados, UTMs, status, consentimento e diagnóstico de integração.",
      "Envio único ao webhook após a conclusão, evitando tratar respostas intermediárias como lead final.",
      "Roteamento condicional para abas distintas da planilha conforme a origem.",
      "Preparação do evento final para o CRM, preservando identificador, contexto e status.",
      "Campos de resposta e erro para facilitar diagnóstico operacional."
    ],
    "evidence": [
      "Mapa dos 34 campos utilizados no payload final.",
      "Regras documentadas de separação por origem.",
      "Endereços de webhook e lógica de submissão final registrados no projeto, mantidos fora da página pública.",
      "Estrutura de status para planilha, automação e CRM.",
      "Código das páginas e do envio disponível no repositório privado do projeto."
    ],
    "limitations": [
      "O case não divulga volume de leads, taxa de conversão, receita ou retorno sobre investimento.",
      "Não se afirma que a automação eliminou integralmente falhas humanas ou operacionais.",
      "A imagem de capa é uma representação editorial aprovada e não constitui registro documental do cliente ou da operação.",
      "Os benefícios descritos correspondem à organização técnica entregue, não a uma promessa de desempenho futuro."
    ]
  },
  {
    "slug": "landing-page-integrada-crm",
    "title": "Landing page de recrutamento integrada ao CRM",
    "summary": "Uma operação de recrutamento precisava transformar uma página de inscrição em uma entrada confiável para o CRM, preservando dados profissionais, padronização de campos e capacidade de diagnóstico.",
    "sector": "Recrutamento e expansão comercial",
    "confidentialityNote": "A identidade da empresa, o identificador do formulário, o portal do CRM e os dados dos candidatos não são exibidos. O conteúdo público descreve apenas o escopo técnico executado.",
    "challenge": [
      "A página precisava coletar dados pessoais e profissionais relevantes sem depender de transcrição manual posterior. Campos com nomes divergentes ou formatos inconsistentes poderiam comprometer a leitura no CRM.",
      "Além de enviar os dados, era necessário identificar rapidamente falhas de integração. Uma submissão aparentemente concluída na interface não poderia ser tratada como sucesso sem confirmação técnica do destino."
    ],
    "strategy": [
      "A solução adotou uma estrutura de campos compatível com a API de formulários do CRM, incluindo nome, sobrenome, e-mail, telefone, função, tempo de profissão, empresa e informação patrimonial relacionada ao processo seletivo.",
      "O envio foi implementado com validação, resposta explícita da integração e registros de diagnóstico. Assim, o fluxo separa preenchimento da página, tentativa de envio e confirmação do CRM."
    ],
    "flow": [
      "Profissional preenche a landing page",
      "Campos são validados e padronizados",
      "API do formulário recebe a submissão",
      "Resposta e diagnóstico confirmam o status"
    ],
    "deliverables": [
      "Landing page responsiva orientada à inscrição profissional.",
      "Mapeamento dos campos da interface para as propriedades oficiais do CRM.",
      "Integração por API de formulários, sem necessidade de copiar dados manualmente.",
      "Validação dos campos obrigatórios antes do envio.",
      "Tratamento de resposta para diferenciar sucesso, rejeição e erro técnico.",
      "Logs de diagnóstico ativados para apoiar manutenção e correção."
    ],
    "evidence": [
      "Relação documentada entre campos da página e propriedades do CRM.",
      "Identificadores de integração registrados no projeto e deliberadamente omitidos da página pública.",
      "Código do envio e do tratamento de resposta disponível no repositório privado.",
      "Logs técnicos utilizados para verificar o comportamento da integração.",
      "Estrutura da landing page e fluxo de submissão revisáveis sem acesso a dados pessoais."
    ],
    "limitations": [
      "O case não divulga quantidade de candidatos, contratações, taxa de conclusão ou custo por inscrição.",
      "A integração técnica não garante, isoladamente, qualidade dos candidatos ou sucesso do processo seletivo.",
      "Nenhum perfil, fotografia ou informação de candidato foi usado como material de divulgação.",
      "A página pública não revela credenciais, IDs, chaves ou endpoints sensíveis."
    ]
  }
];
