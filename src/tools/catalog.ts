export const baseUrl = 'https://www.coutsolutions.com.br';
export const cacPath = '/ferramentas/calculadora-cac';
export const funnelPath = '/ferramentas/calculadora-funil-de-vendas';
export const roiRoasPath = '/ferramentas/calculadora-roi-roas';
export const utmPath = '/ferramentas/gerador-utm';
export const insideSalesPath = '/ferramentas/simulador-inside-sales';

export type ToolId = 'cac' | 'funnel' | 'roi-roas' | 'utm' | 'inside-sales';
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

export const roiRoasFaqs = [
  ['Como calcular o ROAS?', 'Divida a receita atribuída aos anúncios pelo investimento direto em mídia. Um ROAS de 4x significa R$ 4 de receita atribuída para cada R$ 1 investido em anúncios.'],
  ['Como calcular o ROI?', 'Nesta ferramenta, o ROI simples compara receita e investimento total. Quando você informa margem de contribuição, o ROI estimado considera a contribuição da receita antes de descontar o investimento analisado.'],
  ['Qual é a diferença entre ROAS e ROI?', 'ROAS mede eficiência da mídia paga em relação à receita atribuída. ROI mede retorno do investimento considerado e depende de quais custos e ganhos entram no cálculo.'],
  ['ROAS alto significa lucro?', 'Não necessariamente. Margem, impostos, custos do produto, operação e outros gastos podem fazer uma campanha com ROAS alto ter rentabilidade insuficiente.'],
  ['O que é ROAS de equilíbrio?', 'É o múltiplo de receita sobre a mídia necessário para que a margem de contribuição cubra o investimento considerado neste recorte. A ferramenta calcula esse valor quando a margem é informada.'],
  ['ROAS de equilíbrio é o mesmo que break even ROAS?', 'Sim. Break even ROAS é a expressão em inglês usada para o ROAS de equilíbrio: o ponto em que a contribuição informada cobre o investimento considerado no cálculo, sem significar lucro líquido da empresa.'],
  ['Posso usar a calculadora para Google Ads e Meta Ads?', 'Sim. Use investimento e receita atribuída do mesmo período e da mesma regra de atribuição. A lógica também vale para outros canais de mídia paga, desde que os dados comparados sejam consistentes.'],
  ['Outros custos entram no ROI?', 'Sim, quando você os informa. Use apenas custos diretamente ligados à análise e evite duplicar valores já descontados na margem de contribuição.'],
  ['Preciso informar número de vendas?', 'Não. Conversões são opcionais e servem para calcular CPA de mídia, custo total por conversão e ticket médio.'],
  ['Os dados da campanha são enviados para a Cout?', 'Não. Os valores do cálculo ficam no navegador. Se você abrir o formulário comercial, apenas dados de contato e origem da solicitação são enviados.'],
] as const;

export const utmFaqs = [
  ['O que é um link UTM?', 'É uma URL com parâmetros de rastreamento que identificam origem, mídia, campanha e, opcionalmente, termo e conteúdo. Esses parâmetros ajudam a organizar aquisição em ferramentas de analytics.'],
  ['Como criar um link com UTM?', 'Informe a URL de destino e preencha utm_source, utm_medium e utm_campaign. A ferramenta monta o link rastreável automaticamente e preserva parâmetros que já existam na URL.'],
  ['Quais parâmetros UTM são obrigatórios?', 'Para uma convenção útil, use pelo menos utm_source, utm_medium e utm_campaign. utm_term e utm_content são opcionais e ajudam a detalhar segmentações, palavras-chave e criativos.'],
  ['O que é utm_id?', 'utm_id é um identificador opcional de campanha usado em algumas estruturas de mensuração. Esta versão do gerador não cria um campo específico para utm_id, mas preserva esse e outros parâmetros quando já existem na URL de destino.'],
  ['UTM funciona no Google Analytics 4?', 'Sim. O GA4 pode usar parâmetros UTM para classificar aquisição e campanhas, desde que a implementação e a nomenclatura sejam consistentes.'],
  ['Posso usar UTM em Google Ads?', 'Sim, mas avalie sua estrutura de auto-tagging e mensuração antes de misturar convenções. O gerador cria URLs manuais e não substitui a configuração da conta de anúncios.'],
  ['Qual a diferença entre este gerador de UTM e um Campaign URL Builder?', 'Ambos montam URLs com parâmetros de campanha. Este gerador acrescenta presets por canal, padronização de nomenclatura e checklist de consistência, sem exigir cadastro para gerar o link.'],
  ['Posso usar UTM em WhatsApp, e-mail e redes sociais?', 'Sim. UTMs podem identificar links distribuídos em canais como e-mail, WhatsApp, redes sociais, influenciadores e parceiros, desde que o destino aceite os parâmetros.'],
  ['Devo usar UTM em links internos do meu próprio site?', 'Em geral, não. UTMs são mais adequadas para identificar aquisição externa. Em links internos, prefira eventos ou parâmetros próprios para não sobrescrever ou fragmentar informações de campanha e atribuição.'],
  ['Maiúsculas e minúsculas fazem diferença?', 'Podem fragmentar relatórios quando a mesma origem ou campanha é nomeada de formas diferentes. A padronização desta ferramenta converte valores para minúsculas e remove variações comuns.'],
  ['O gerador altera minha página de destino?', 'Não. Ele preserva a URL informada e acrescenta ou atualiza apenas os parâmetros UTM. Outros parâmetros e o fragmento da URL são preservados.'],
  ['A Cout Solutions recebe as URLs que eu gerar?', 'Não. A montagem do link acontece no navegador e a URL digitada não é enviada ao Analytics nem ao formulário comercial.'],
] as const;

export const insideSalesFaqs = [
  ['O que é Inside Sales?', 'Inside Sales é um modelo de vendas conduzido remotamente por telefone, videoconferência, e-mail, WhatsApp e outros canais digitais. Ele pode abranger prospecção, qualificação, discovery, negociação e fechamento com apoio de CRM e dados.'],
  ['O que é role play de vendas?', 'Role play de vendas é uma simulação de conversa comercial usada para treinar situações reais, como discovery, objeções, qualificação e fechamento. O vendedor pratica em ambiente seguro, recebe feedback e repete o cenário.'],
  ['Como funciona este simulador de Inside Sales?', 'Você escolhe um cenário, responde como faria em uma call e o simulador reage aos sinais do texto. No final, recebe um scorecard de discovery, escuta, qualificação, valor, objeções e próximo passo.'],
  ['Existe simulador de vendas para SDR e closer?', 'Sim. Um simulador de vendas pode reproduzir cenários de prospecção, discovery, qualificação, objeções e fechamento para que SDRs, BDRs, closers e vendedores consultivos pratiquem decisões comerciais antes de uma conversa real.'],
  ['Como fazer treinamento de vendas para Inside Sales?', 'Combine role plays frequentes, cenários reais, critérios objetivos de avaliação e repetição focada em poucas competências por vez. Discovery, escuta, qualificação, proposta de valor, objeções e próximo passo são dimensões úteis para treinar uma operação de Inside Sales.'],
  ['O simulador usa inteligência artificial?', 'A versão atual usa uma engine adaptativa local baseada em sinais de conversa e cenários estruturados. Ela não envia o texto digitado para um modelo externo e não pretende substituir avaliação humana de uma call real.'],
  ['Como treinar objeções de vendas?', 'Pratique primeiro reconhecer a preocupação e investigar o que existe por trás da frase. Depois conecte a resposta ao impacto e ao contexto que o próprio prospect informou, em vez de partir direto para defesa, desconto ou pressão.'],
  ['Quais perguntas usar em discovery?', 'Perguntas úteis exploram situação atual, problema, impacto, prioridade, resultado esperado e processo decisório. Prefira perguntas abertas e aprofunde uma resposta antes de empilhar novas perguntas.'],
  ['Qual é a diferença entre Inside Sales e telemarketing?', 'Inside Sales pode operar de forma consultiva ao longo de um ciclo comercial completo, com qualificação, CRM e múltiplos contatos. Telemarketing costuma ser mais orientado a grande volume de ligações e execução de um fluxo ou oferta padronizada.'],
  ['O score garante que eu venderia em uma call real?', 'Não. O score é um recurso de treinamento heurístico. Ele analisa sinais do texto e não consegue medir integralmente tom de voz, contexto, produto, relacionamento, timing ou intenção do prospect.'],
  ['Minhas respostas são enviadas para a Cout Solutions?', 'Não. As respostas do role play ficam nesta sessão do navegador e não são enviadas ao Analytics nem ao formulário comercial. Se você solicitar contato, apenas seus dados de contato e a origem da solicitação são enviados.'],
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
    title: 'Calculadora de Funil de Vendas Grátis: Metas e Conversão | Cout Solutions',
    description: 'Simule seu funil de vendas: informe meta de receita, ticket e taxas de conversão para calcular vendas, propostas, oportunidades, leads e visitantes necessários.',
    category: 'VENDAS',
    summary: 'Transforme a meta de receita em vendas, propostas, oportunidades, leads e visitantes necessários.',
    cta: 'Simular funil',
    featureList: ['Planejamento reverso do funil', 'Cálculo de leads e vendas', 'Análise de sensibilidade de conversão'],
    faqs: funnelFaqs,
  },
  {
    id: 'roi-roas',
    path: roiRoasPath,
    name: 'Calculadora de ROAS e ROI',
    title: 'Calculadora de ROAS e ROI Grátis | Cout Solutions',
    description: 'Calcule ROAS, ROI e ROAS de equilíbrio para campanhas de Google Ads, Meta Ads e mídia paga. Compare receita, margem, investimento e CPA.',
    category: 'PERFORMANCE',
    summary: 'Calcule ROAS e ROI de mídia paga, encontre o ROAS de equilíbrio e compare receita, margem, investimento e custos por conversão.',
    cta: 'Calcular retorno',
    featureList: ['Calculadora de ROAS', 'Cálculo de ROI', 'ROAS de equilíbrio', 'Break even ROAS', 'CPA e ticket médio', 'Margem de contribuição'],
    faqs: roiRoasFaqs,
  },
  {
    id: 'utm',
    path: utmPath,
    name: 'Gerador de UTM',
    title: 'Gerador de UTM Grátis: Crie Links Rastreáveis | Cout Solutions',
    description: 'Crie links UTM rastreáveis para GA4, Google Ads, Meta Ads, WhatsApp e e-mail. Gerador grátis, sem cadastro, com presets e padronização.',
    category: 'MENSURAÇÃO',
    summary: 'Crie links UTM rastreáveis e padronizados para GA4, Google Ads, Meta Ads, e-mail, WhatsApp e redes sociais.',
    cta: 'Gerar UTM',
    featureList: ['Gerador de link UTM', 'Criação de links rastreáveis', 'Presets por canal', 'Padronização de nomenclatura', 'Checklist de consistência'],
    faqs: utmFaqs,
  },
  {
    id: 'inside-sales',
    path: insideSalesPath,
    name: 'Simulador de Inside Sales',
    title: 'Simulador de Inside Sales Grátis: Role Play de Vendas e SDR | Cout',
    description: 'Treine Inside Sales com simulador de vendas, role play, discovery e objeções para SDR, BDR, closer e equipes comerciais. Feedback prático e gratuito.',
    category: 'VENDAS',
    summary: 'Use um simulador de vendas para treinar Inside Sales, SDR, role play, discovery, objeções e qualificação com cenários adaptativos e scorecard.',
    cta: 'Treinar vendas',
    featureList: ['Simulador de vendas', 'Treinamento de vendas', 'Role play de vendas', 'Treinamento de SDR', 'Cenários de objeções', 'Scorecard de competências', 'Modo guiado e prova cega'],
    faqs: insideSalesFaqs,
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
        description: tool?.description ?? 'Ferramentas gratuitas de Growth, marketing, vendas e mensuração da Cout Solutions.',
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
          description: tool.description,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript for interactive use',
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