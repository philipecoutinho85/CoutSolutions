export const baseUrl = 'https://www.coutsolutions.com.br';
export const cacPath = '/ferramentas/calculadora-cac';
export const budgetPlannerPath = '/ferramentas/google-ads-budget-planner';

export type ToolId = 'cac' | 'google-ads-budget-planner';

export const toolsCatalog = [
  {
    id: 'cac' as const,
    path: cacPath,
    name: 'Calculadora de CAC',
    title: 'Calculadora de CAC Grátis + Diagnóstico de Aquisição | Cout',
    description: 'Calcule seu custo de aquisição de clientes, entenda as conversões do funil e simule metas com seus próprios dados. Grátis e sem cadastro para calcular.',
    shortDescription: 'Calcule o custo de conquistar clientes, interprete seu funil e projete uma meta com as taxas atuais.',
    eyebrow: '01 / AQUISIÇÃO',
    cta: 'Abrir calculadora',
  },
  {
    id: 'google-ads-budget-planner' as const,
    path: budgetPlannerPath,
    name: 'Google Ads Budget Planner',
    title: 'Calculadora de Orçamento Google Ads | Cout Solutions',
    description: 'Simule orçamento, CPC, cliques, leads, qualificação e CAC para estruturar cenários de investimento em Google Ads sem promessas de resultado.',
    shortDescription: 'Simule investimento, CPC, cliques, leads, qualificação e CAC antes de definir sua verba de mídia.',
    eyebrow: '02 / MÍDIA PAGA',
    cta: 'Simular orçamento',
  },
];

export const cacFaqs = [
  ['O que é CAC e como calcular?', 'CAC é o custo de aquisição de cliente. Some os investimentos em marketing e vendas destinados à aquisição e divida pelos novos clientes conquistados no mesmo período.'],
  ['O que entra no investimento em marketing e vendas?', 'Inclua mídia, produção, agência, ferramentas, salários e encargos das equipes e comissões ligados à aquisição. Rateie custos compartilhados com um critério consistente e evite contar o mesmo gasto duas vezes.'],
  ['Qual é um CAC bom?', 'Não existe um valor universal. A análise depende de margem, receita por cliente, retenção, prazo de recuperação do investimento e ciclo comercial. Compare períodos e canais equivalentes antes de decidir.'],
  ['Posso calcular se não conquistei clientes?', 'Com zero novos clientes, o CAC não pode ser calculado: a divisão por zero é indefinida. O investimento continua visível, e métricas como CPL podem ser calculadas quando há leads.'],
  ['Qual período devo usar?', 'Use o mesmo período para custos e resultados. Em vendas com ciclo longo, também acompanhe coortes: os clientes fechados hoje podem ter sido adquiridos por investimentos de meses anteriores.'],
  ['A projeção garante a meta de clientes?', 'Não. É uma projeção matemática que mantém as taxas e o custo médio atuais. Capacidade comercial, concorrência, sazonalidade e saturação de mídia podem alterar o resultado.'],
  ['Preciso cadastrar meus dados para usar?', 'Não. O cálculo e a simulação são gratuitos. Os números ficam apenas no navegador e não são enviados no formulário. Se solicitar uma análise da Cout, você compartilha seus contatos e a origem da solicitação.'],
  ['ROAS é a mesma coisa que ROI?', 'Não. ROAS relaciona receita atribuída à mídia e gasto com anúncios. O ROI estimado de aquisição desta ferramenta desconta marketing e vendas da contribuição gerada pela receita, usando a margem informada. Não é o lucro líquido da empresa.'],
];
export const faqs = cacFaqs;

export const budgetFaqs = [
  ['Quanto devo investir em Google Ads?', 'Não existe um valor universal. A verba precisa ser lida junto com CPC, volume de cliques, conversão da página, qualificação dos leads, taxa de fechamento e capacidade comercial. Esta ferramenta organiza essas premissas em um cenário matemático.'],
  ['A calculadora prevê quantos clientes vou conseguir?', 'Não. Os resultados são simulações baseadas exclusivamente nas premissas informadas. Concorrência, demanda, qualidade do anúncio, experiência da página, atendimento e sazonalidade podem alterar o desempenho real.'],
  ['O que é CPC?', 'CPC é o custo por clique. Nesta ferramenta, ele é usado para estimar quantos cliques determinado orçamento poderia comprar no cenário informado.'],
  ['O que é taxa de qualificação?', 'É a parcela dos leads que realmente possui perfil comercial compatível com o negócio. Separar lead de lead qualificado evita avaliar mídia apenas por volume.'],
  ['Por que a ferramenta calcula CAC de mídia?', 'O CAC de mídia divide a verba simulada pelo número estimado de clientes. Ele não inclui todos os custos de marketing e vendas e, por isso, não substitui o CAC completo da operação.'],
  ['Os cenários conservador e eficiente são benchmarks?', 'Não. São apenas variações matemáticas das taxas informadas para demonstrar sensibilidade. Eles não representam médias de mercado nem previsões.'],
];

export function getTool(id: ToolId) {
  return toolsCatalog.find(tool => tool.id === id)!;
}

export function toolSchema(tool: ToolId | boolean | null = null) {
  const toolId: ToolId | null = typeof tool === 'boolean' ? (tool ? 'cac' : null) : tool;
  const selected = toolId ? getTool(toolId) : null;
  const path = selected?.path ?? '/ferramentas';
  const url = baseUrl + path;
  const faqSet = toolId === 'cac' ? cacFaqs : toolId === 'google-ads-budget-planner' ? budgetFaqs : [];
  const featureList = toolId === 'cac'
    ? ['Cálculo de CAC', 'Diagnóstico de aquisição', 'Simulação de metas']
    : ['Simulação de orçamento de mídia', 'Cenários de CPC e conversão', 'Análise de sensibilidade', 'CAC de mídia estimado'];
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': selected ? 'WebPage' : 'CollectionPage', '@id': url + '#webpage', url, name: selected?.title ?? 'Ferramentas de Growth | Cout Solutions', description: selected?.description, inLanguage: 'pt-BR', isPartOf: { '@id': baseUrl + '/#website' } },
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: baseUrl + '/ferramentas' },
      ...(selected ? [{ '@type': 'ListItem', position: 3, name: selected.name, item: url }] : []),
    ] },
    ...(selected ? [
      { '@type': 'WebApplication', '@id': url + '#app', name: selected.name, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript for calculations', inLanguage: 'pt-BR', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, featureList, publisher: { '@type': 'Organization', name: 'Cout Solutions', url: baseUrl } },
      ...(faqSet.length ? [{ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faqSet.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }] : []),
    ] : []),
  ] };
}
