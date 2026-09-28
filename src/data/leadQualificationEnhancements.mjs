export const leadQualificationExtraSections = [
  {
    title: 'Quanto tempo uma empresa deveria levar para qualificar um lead?',
    paragraphs: [
      'Não existe um tempo médio universal de qualificação que sirva para todos os negócios. O parâmetro mais útil é um SLA de resposta definido de acordo com a intenção do contato. Quanto maior a intenção demonstrada, menor deveria ser o intervalo entre a entrada do lead e a primeira ação comercial real.',
      {
        text: 'Para leads inbound de alta intenção, como pedido de orçamento, demonstração ou contato comercial, uma meta operacional de 5 a 10 minutos durante o horário de atendimento é agressiva, mas coerente com boas práticas de speed-to-lead. A HubSpot destaca que reduzir o tempo de resposta para menos de 30 minutos pode melhorar a eficiência comercial, enquanto metas de cinco a dez minutos exigem roteamento e processos preparados para velocidade.',
        links: [
          { label: 'HubSpot', path: 'https://www.hubspot.com/reduce-lead-response-time', external: true }
        ]
      },
      {
        text: 'Um playbook B2B publicado pela LeanData em 2025 reforça a importância dessa janela inicial e cita vantagem expressiva para equipes que respondem em poucos minutos em comparação com respostas após meia hora. A leitura correta, porém, não é que todo lead precise estar completamente qualificado em cinco minutos. O que precisa acontecer rápido é o primeiro contato útil e o início da triagem.',
        links: [
          { label: 'LeanData', path: 'https://www.leandata.com/wp-content/uploads/2025/06/B2B-Lead-Response-Time-Playbook-eBook-062525.pdf', external: true }
        ]
      },
      'A qualificação completa pode acontecer na própria conversa ou exigir mais de uma interação. Em vendas simples, alguns minutos podem bastar. Em operações B2B consultivas, confirmar problema, orçamento, autoridade, prazo e aderência pode levar horas ou dias. Por isso, vale separar duas métricas: tempo até o primeiro contato e tempo até a classificação final como qualificado, nutrição ou desqualificado.',
      'Uma regra operacional razoável é: lead de alta intenção deve receber uma primeira ação humana ou comercial em minutos; leads menos urgentes podem seguir uma fila com SLA maior. O que não deveria acontecer é deixar um pedido comercial novo parado sem dono enquanto a empresa mede apenas o número de formulários recebidos.'
    ]
  },
  {
    title: 'Qual é a vida útil de um lead?',
    paragraphs: [
      'A expressão “vida útil do lead” pode induzir a uma falsa precisão. Não existe um número médio confiável de dias após o qual todo lead deixa de ter valor. O que existe é uma janela de intenção, e ela varia conforme origem, urgência, ticket, ciclo de vendas e tipo de solução.',
      'Um contato que pede orçamento hoje pode estar comparando fornecedores agora. Nesse caso, a intenção comercial é perecível: horas de atraso podem ser relevantes porque o comprador continua avançando com outras opções. Já um contato com bom perfil, mas decisão prevista para daqui a seis meses, não está “morto”; ele está em outra etapa e deveria entrar em nutrição ou acompanhamento.',
      'Para gestão, é mais útil classificar a base em três estados: lead ativo, com intenção e próximo passo definido; lead em nutrição, com aderência mas sem momento de compra; e lead desqualificado, quando existe uma razão objetiva para não avançar. Essa lógica evita tanto abandonar oportunidades cedo demais quanto manter indefinidamente contatos sem potencial no pipeline.',
      'A própria velocidade de resposta mostra por que intenção e tempo estão relacionados: estudos e playbooks de speed-to-lead tratam os primeiros minutos e horas como uma janela crítica para contatos inbound. Depois dessa janela inicial, o lead pode continuar comercialmente viável, mas a empresa já perdeu parte da vantagem de contexto e atenção.',
      'Em vez de perguntar “quantos dias um lead vive?”, a pergunta operacional deveria ser: “por quanto tempo os leads deste canal e deste perfil continuam avançando antes de esfriar?”. A resposta deve vir do CRM, comparando data de entrada, primeira resposta, qualificação, reuniões, reativações, perdas e vendas.'
    ]
  },
  {
    title: 'LTV não é do lead: entenda o valor econômico por trás da qualificação',
    paragraphs: [
      {
        text: 'LTV, ou Customer Lifetime Value, é o valor que um cliente gera ao longo de todo o relacionamento com a empresa. Portanto, tecnicamente, um lead ainda não possui LTV: ele possui uma probabilidade de se transformar em cliente. A Shopify define o CLV como o valor total associado ao relacionamento com o cliente e apresenta uma fórmula baseada em valor médio de compra, frequência e duração média do relacionamento.',
        links: [
          { label: 'Shopify', path: 'https://www.shopify.com/br/blog/lifetime-value-do-cliente', external: true }
        ]
      },
      'Essa distinção importa porque marketing não deveria comparar CPL apenas com o valor da primeira venda. Em negócios recorrentes, um cliente pode gerar receita durante meses ou anos. Se a empresa conhece o LTV médio por segmento, consegue avaliar quanto faz sentido investir para adquirir clientes com perfis diferentes.',
      'Para estimar o valor econômico de um lead antes da venda, pode-se trabalhar com valor esperado do lead. Uma aproximação simples é multiplicar a taxa histórica de conversão de lead em cliente pelo LTV médio do cliente daquele segmento. Se o LTV médio for R$ 20 mil e 5% dos leads semelhantes virarem clientes, o valor esperado bruto de um lead seria R$ 1 mil antes de considerar custos, margem e diferenças de qualidade.',
      'A fórmula não deve virar licença para pagar qualquer CPL abaixo desse valor. É preciso considerar margem, custo comercial, prazo para receber a receita, churn, inadimplência e capacidade operacional. Em empresas maduras, o ideal é calcular o LTV com base em margem ou contribuição, não apenas em receita bruta.',
      'Esse raciocínio também melhora a qualificação. Dois canais podem gerar o mesmo número de leads e a mesma taxa de conversão, mas atrair clientes com LTVs muito diferentes. Nesse cenário, avaliar apenas CPL e quantidade de leads esconderia qual origem realmente cria mais valor para o negócio.'
    ]
  }
];

export const leadQualificationExtraFaqs = [
  {
    question: 'Quanto tempo deve levar para qualificar um lead?',
    answer: 'Não existe um prazo universal. Para leads inbound de alta intenção, o primeiro contato deveria ocorrer idealmente em poucos minutos, com metas de 5 a 10 minutos sendo usadas em operações orientadas a speed-to-lead. A qualificação completa pode acontecer na mesma conversa ou levar horas ou dias em vendas consultivas. O ideal é medir separadamente tempo até a primeira resposta e tempo até a classificação final.'
  },
  {
    question: 'Qual é a vida útil média de um lead?',
    answer: 'Não existe uma vida útil média válida para todos os leads. A janela depende da intenção, origem e ciclo de vendas. Leads de alta intenção podem esfriar rapidamente quando não recebem resposta, enquanto contatos com bom perfil podem permanecer em nutrição por semanas ou meses até surgir o momento de compra.'
  },
  {
    question: 'O que é LTV de um lead?',
    answer: 'Tecnicamente, LTV é uma métrica de cliente, não de lead. O LTV estima o valor gerado por um cliente ao longo do relacionamento. Para um lead, pode-se calcular um valor esperado aproximado multiplicando a probabilidade histórica de conversão pelo LTV médio do cliente, ajustando depois por margem e custos comerciais.'
  }
];

export const leadQualificationExtraReferences = [
  { label: 'HubSpot — lead response time e speed-to-lead', url: 'https://www.hubspot.com/reduce-lead-response-time' },
  { label: 'LeanData — B2B Lead Response Time Playbook 2025', url: 'https://www.leandata.com/wp-content/uploads/2025/06/B2B-Lead-Response-Time-Playbook-eBook-062525.pdf' },
  { label: 'Shopify Brasil — Lifetime Value do cliente', url: 'https://www.shopify.com/br/blog/lifetime-value-do-cliente' }
];

export const leadQualificationExtraKeywords = [
  'tempo para qualificar leads',
  'tempo de resposta de leads',
  'vida útil do lead',
  'LTV',
  'customer lifetime value',
  'valor esperado do lead'
];

export function enhanceLeadQualificationArticle(article) {
  if (!article || article.slug !== 'como-qualificar-leads') return article;

  const insertionIndex = article.sections.findIndex((section) => section.title === 'A pergunta que importa não é “quantos leads chegaram?”');
  const sections = [...article.sections];
  sections.splice(insertionIndex >= 0 ? insertionIndex : sections.length, 0, ...leadQualificationExtraSections);

  return {
    ...article,
    sections,
    faqs: [...article.faqs, ...leadQualificationExtraFaqs],
    references: [...article.references, ...leadQualificationExtraReferences],
    keywords: [...article.keywords, ...leadQualificationExtraKeywords]
  };
}
