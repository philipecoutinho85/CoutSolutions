export const baseUrl = 'https://www.coutsolutions.com.br';
export const cacPath = '/ferramentas/calculadora-cac';
export const funnelPath = '/ferramentas/calculadora-funil-de-vendas';

export type ToolId = 'cac' | 'funnel';
export type ToolPage = 'hub' | ToolId;
export type ToolFaq = readonly [string, string];
export type ToolMeta = {
  id: ToolId;
  path: string;
  name: string;
  title: string;
  description: string;
  category: string;
  summary: string;
  cta: string;
  featureList: readonly string[];
  faqs: readonly ToolFaq[];
};

export const cacFaqs = [
  ['O que é CAC e como calcular?', 'CAC é o custo de aquisição de cliente. Some os investimentos em marketing e vendas destinados à aquisição e divida pelos novos clientes conquistados no mesmo período.'],
  ['O que entra no investimento em marketing e vendas?', 'Inclua mídia, produção, agência, ferramentas, salários e encargos das equipes e comissões ligados à aquisição. Rateie custos compartilhados com um critério consistente e evite contar o mesmo gasto duas vezes.'],
  ['Qual é um CAC bom?', 'Não existe um valor universal. A análise depende de margem, receita por cliente, retenção, prazo de recuperação do investimento e ciclo comercial. Compare períodos e canais equivalentes antes de decidir.'],
  ['Posso calcular se não conquistei clientes?', 'Com zero novos clientes, o CAC não pode ser calculado: a divisão por zero é indefinida. O investimento continua visível, e métricas como CPL podem ser calculadas quando há leads.'],
  ['Qual período devo usar?', 'Use o mesmo período para custos e resultados. Em vendas com ciclo longo, também acompanhe coortes: os clientes fechados hoje podem ter sido adquiridos por investimentos de meses anteriores.'],
  ['A projeção garante a meta de clientes?', 'Não. É uma projeção matemática que mantém as taxas e o custo médio atuais. Capacidade comercial, concorrência, sazonalidade e saturação de mídia podem alterar o resultado.'],
  ['Preciso cadastrar meus dados para usar?', 'Não. O cálculo e a simulação são gratuitos. Os números ficam apenas no navegador e não são enviados no formulário. Se solicitar uma análise da Cout, você compartilha seus contatos e a origem da solicitação.'],
  ['ROAS é a mesma coisa que ROI?', 'Não. ROAS relaciona receita atribuída à mídia e gasto com anúncios. O ROI estimado de aquisição desta ferramenta desconta marketing e vendas da contribuição gerada pela receita, usando a margem informada. Não é o lucro líquido da empresa.'],
] as const;

export const funnelFaqs = [
  ['O que é funil de vendas?', 'Funil de vendas representa as etapas que uma oportunidade percorre até virar cliente. Ele ajuda a conectar volumes de topo, como visitantes e leads, às etapas comerciais, como oportunidades, propostas e vendas.'],
  ['Como calcular quantos leads preciso para vender?', 'Defina quantas vendas são necessárias e caminhe para trás dividindo cada etapa pela respectiva taxa de conversão. A calculadora faz esse planejamento reverso automaticamente.'],
  ['Qual taxa de conversão devo usar?', 'Use, sempre que possível, taxas históricas do mesmo canal, período e definição de etapa. Não há uma taxa universal adequada para todos os negócios.'],
  ['A calculadora garante que a meta será atingida?', 'Não. O resultado é uma simulação matemática baseada nas taxas informadas. Qualidade dos leads, sazonalidade, capacidade do time, concorrência e mudanças de canal podem alterar o resultado real.'],
  ['Por que os volumes são arredondados para cima?', 'Porque não existe fração de lead, proposta ou venda. O arredondamento garante que o volume calculado seja suficiente para alcançar a quantidade inteira da etapa seguinte no cenário informado.'],
  ['O que significa a análise de +1 ponto percentual?', 'Ela recalcula o cenário aumentando uma única taxa em 1 ponto percentual e mantendo as demais iguais. Serve para medir sensibilidade matemática, não para afirmar qual é a causa do gargalo.'],
  ['O CPL é obrigatório?', 'Não. O custo por lead é opcional. Quando informado, a ferramenta multiplica o CPL pelo número de leads necessários para estimar o investimento correspondente, mantendo o custo atual.'],
  ['Meus dados são enviados para a Cout Solutions?', 'Não. Os valores usados na simulação ficam no navegador. Se você solicitar uma análise, o formulário envia apenas os dados de contato e a origem da solicitação.'],
] as const;

export const faqs = cacFaqs;

export const toolsCatalog: readonly ToolMeta[] = [
  {
    id: 'cac',
    path: cacPath,
    name: 'Calculadora de CAC',
    title: 'Calculadora de CAC Grátis + Diagnóstico de Aquisição | Cout',
    description: 'Calcule seu custo de aquisição de clientes, entenda as conversões do funil e simule metas com seus próprios dados. Grátis e sem cadastro para calcular.',
    category: 'AQUISIÇÃO',
    summary: 'Calcule o custo de conquistar clientes, interprete conversões e projete metas com seus próprios dados.',
    cta: 'Abrir calculadora',
    featureList: ['Cálculo de CAC', 'Diagnóstico de aquisição', 'Simulação de metas'],
    faqs: cacFaqs,
  },
  {
    id: 'funnel',
    path: funnelPath,
    name: 'Calculadora de Funil de Vendas',
    title: 'Calculadora de Funil de Vendas Grátis: Metas e Conversão | Cout',
    description: 'Simule seu funil de vendas: informe meta de receita, ticket e taxas de conversão para calcular vendas, propostas, oportunidades, leads e visitantes necessários.',
    category: 'VENDAS',
    summary: 'Transforme a meta de receita em vendas, propostas, oportunidades, leads e visitantes necessários.',
    cta: 'Simular funil',
    featureList: ['Planejamento reverso do funil', 'Cálculo de leads e vendas', 'Análise de sensibilidade de conversão'],
    faqs: funnelFaqs,
  },
];

export function getToolMeta(id: ToolId) {
  return toolsCatalog.find(tool => tool.id === id)!;
}

function normalizePage(page: ToolPage | boolean): ToolPage {
  if (typeof page === 'boolean') return page ? 'cac' : 'hub';
  return page;
}

export function toolSchema(input: ToolPage | boolean = 'hub') {
  const page = normalizePage(input);
  const tool = page === 'hub' ? null : getToolMeta(page);
  const path = tool?.path ?? '/ferramentas';
  const url = baseUrl + path;
  const title = tool?.title ?? 'Ferramentas de Growth | Cout Solutions';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': tool ? 'WebPage' : 'CollectionPage',
        '@id': url + '#webpage',
        url,
        name: title,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': baseUrl + '/#website' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: baseUrl + '/' },
          { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: baseUrl + '/ferramentas' },
          ...(tool ? [{ '@type': 'ListItem', position: 3, name: tool.name, item: url }] : []),
        ],
      },
      ...(!tool ? [{
        '@type': 'ItemList',
        '@id': url + '#tools',
        name: 'Ferramentas de Growth da Cout Solutions',
        itemListElement: toolsCatalog.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          url: baseUrl + item.path,
        })),
      }] : [
        {
          '@type': 'WebApplication',
          '@id': url + '#app',
          name: tool.name,
          url,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript for calculations',
          inLanguage: 'pt-BR',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          featureList: tool.featureList,
          publisher: { '@type': 'Organization', name: 'Cout Solutions', url: baseUrl },
        },
        {
          '@type': 'FAQPage',
          '@id': url + '#faq',
          mainEntity: tool.faqs.map(([question, answer]) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        },
      ]),
    ],
  };
}
