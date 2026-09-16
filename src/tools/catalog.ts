export const baseUrl = 'https://www.coutsolutions.com.br';
export const cacPath = '/ferramentas/calculadora-cac';
// Register future tools here only when they are available.
export const toolsCatalog = [{
  id: 'cac', path: cacPath, name: 'Calculadora de CAC',
  title: 'Calculadora de CAC Grátis + Diagnóstico de Aquisição | Cout',
  description: 'Calcule seu custo de aquisição de clientes, entenda as conversões do funil e simule metas com seus próprios dados. Grátis e sem cadastro para calcular.',
}];
export const faqs = [
  ['O que é CAC e como calcular?', 'CAC é o custo de aquisição de cliente. Some os investimentos em marketing e vendas destinados à aquisição e divida pelos novos clientes conquistados no mesmo período.'],
  ['O que entra no investimento em marketing e vendas?', 'Inclua mídia, produção, agência, ferramentas, salários e encargos das equipes e comissões ligados à aquisição. Rateie custos compartilhados com um critério consistente e evite contar o mesmo gasto duas vezes.'],
  ['Qual é um CAC bom?', 'Não existe um valor universal. A análise depende de margem, receita por cliente, retenção, prazo de recuperação do investimento e ciclo comercial. Compare períodos e canais equivalentes antes de decidir.'],
  ['Posso calcular se não conquistei clientes?', 'Com zero novos clientes, o CAC não pode ser calculado: a divisão por zero é indefinida. O investimento continua visível, e métricas como CPL podem ser calculadas quando há leads.'],
  ['Qual período devo usar?', 'Use o mesmo período para custos e resultados. Em vendas com ciclo longo, também acompanhe coortes: os clientes fechados hoje podem ter sido adquiridos por investimentos de meses anteriores.'],
  ['A projeção garante a meta de clientes?', 'Não. É uma projeção matemática que mantém as taxas e o custo médio atuais. Capacidade comercial, concorrência, sazonalidade e saturação de mídia podem alterar o resultado.'],
  ['Preciso cadastrar meus dados para usar?', 'Não. O cálculo e a simulação são gratuitos. Os números ficam apenas no navegador e não são enviados no formulário. Se solicitar uma análise da Cout, você compartilha seus contatos e a origem da solicitação.'],
  ['ROAS é a mesma coisa que ROI?', 'Não. ROAS relaciona receita atribuída à mídia e gasto com anúncios. O ROI estimado de aquisição desta ferramenta desconta marketing e vendas da contribuição gerada pela receita, usando a margem informada. Não é o lucro líquido da empresa.'],
];
export function toolSchema(isCac: boolean) {
  const path = isCac ? cacPath : '/ferramentas';
  const url = baseUrl + path;
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': isCac ? 'WebPage' : 'CollectionPage', '@id': url + '#webpage', url, name: isCac ? toolsCatalog[0].title : 'Ferramentas de Growth | Cout Solutions', inLanguage: 'pt-BR', isPartOf: { '@id': baseUrl + '/#website' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: baseUrl + '/ferramentas' },
      ...(isCac ? [{ '@type': 'ListItem', position: 3, name: 'Calculadora de CAC', item: url }] : []),
    ] },
    ...(isCac ? [
      { '@type': 'WebApplication', '@id': url + '#app', name: 'Cout Growth Calculator — Calculadora de CAC', url, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript for calculations', inLanguage: 'pt-BR', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, featureList: ['Cálculo de CAC', 'Diagnóstico de aquisição', 'Simulação de metas'], publisher: { '@type': 'Organization', name: 'Cout Solutions', url: baseUrl } },
      { '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
    ] : []),
  ] };
}
