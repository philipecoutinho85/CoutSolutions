import EditorialArticlePage from '../components/EditorialArticlePage';

const references = [
  {
    label: 'Google Analytics: eventos recomendados para geração de leads',
    url: 'https://support.google.com/analytics/answer/9267735?hl=pt-BR'
  },
  {
    label: 'Google Analytics: eventos principais e conversões',
    url: 'https://support.google.com/analytics/answer/13965727?hl=pt-br'
  },
  {
    label: 'Google Search Console: relatório de performance',
    url: 'https://support.google.com/webmasters/answer/7576553?hl=pt-BR'
  },
  {
    label: 'Google Search Console: impressões, posição e cliques',
    url: 'https://support.google.com/webmasters/answer/7042828?hl=pt-BR'
  }
];

const sections = [
  {
    title: 'Tráfego não é oportunidade comercial',
    paragraphs: [
      'Um site pode receber visitas e continuar sem gerar negócio. Sessões, visualizações e tempo de permanência ajudam a compreender comportamento, mas não comprovam que alguém pediu contato, foi qualificado ou comprou.',
      'A mensuração precisa acompanhar uma sequência. Primeiro, a empresa é encontrada. Depois, a pessoa acessa uma página relevante, entende a oferta, executa uma ação de contato e, finalmente, entra no processo comercial. Misturar essas etapas transforma indicadores de atenção em resultados que ainda não aconteceram.'
    ]
  },
  {
    title: 'A cadeia mínima de mensuração',
    paragraphs: [
      'Uma estrutura confiável começa pela origem da visita e termina no resultado comercial. Cada etapa deve possuir um identificador claro e uma responsabilidade definida.'
    ],
    bullets: [
      'Impressão e consulta: mostram como a página apareceu na Pesquisa Google.',
      'Acesso à página: registra a visita e o conteúdo consumido.',
      'Interação com CTA: indica intenção, mas ainda não é lead confirmado.',
      'Submissão aceita: ocorre somente quando o formulário recebe confirmação de sucesso.',
      'Lead qualificado: depende de critérios comerciais, não apenas do preenchimento.',
      'Oportunidade ou venda: precisa retornar ao sistema de mensuração ou ao CRM.'
    ]
  },
  {
    title: 'O que deve contar como lead no GA4',
    paragraphs: [
      'Para formulários, o evento recomendado é generate_lead. Ele deve ser acionado depois que a submissão foi aceita, e não quando o usuário apenas clica no botão. Um clique pode falhar por validação, instabilidade de rede ou rejeição do servidor.',
      'Marcar generate_lead como evento principal permite analisar os canais que participaram da conversão. Ainda assim, o evento representa um contato recebido. A qualificação precisa ser registrada separadamente quando a operação tiver capacidade para isso.'
    ]
  },
  {
    title: 'Como preservar a origem do contato',
    paragraphs: [
      'A origem deve ser registrada no momento da entrada e enviada junto com o lead. Isso inclui parâmetros UTM, página de origem, referência anterior e identificador da campanha quando aplicável.',
      'Guardar apenas a informação exibida pelo navegador no fim da jornada pode apagar o primeiro contato. Em questionários com várias etapas, o payload final deve carregar o contexto acumulado desde a entrada.'
    ],
    bullets: [
      'utm_source, utm_medium e utm_campaign;',
      'página de entrada e página de conversão;',
      'referrer quando disponível;',
      'data e identificador único do lead;',
      'status do envio para planilha, automação e CRM.'
    ]
  },
  {
    title: 'O painel mínimo para tomada de decisão',
    paragraphs: [
      'Um painel útil não precisa começar complexo. O objetivo é relacionar demanda, comportamento e resultado confirmado. A leitura semanal deve mostrar quais páginas aparecem, quais recebem cliques e quais originam contatos válidos.'
    ],
    bullets: [
      'Impressões, cliques, CTR e consultas por página no Search Console;',
      'sessões por canal e página de entrada no GA4;',
      'eventos de CTA separados de generate_lead;',
      'leads confirmados por origem;',
      'leads qualificados e motivos de desqualificação;',
      'tempo entre entrada, resposta e avanço comercial.'
    ]
  },
  {
    title: 'Erros que distorcem o desempenho',
    paragraphs: [
      'O erro mais comum é chamar qualquer interação de conversão. Rolagem, clique no WhatsApp e abertura de formulário podem ser sinais úteis, mas não substituem a confirmação do contato.',
      'Outro problema é analisar apenas médias agregadas. Uma página pode crescer para consultas novas e reduzir sua posição média sem perder as consultas prioritárias. Por isso, consultas, páginas, dispositivos e períodos precisam ser segmentados antes de uma conclusão.'
    ],
    bullets: [
      'Disparar lead antes da resposta positiva do servidor.',
      'Duplicar eventos em reenvios ou recarregamentos.',
      'Perder UTMs durante a navegação.',
      'Comparar períodos muito curtos com pouco volume.',
      'Não devolver ao marketing a informação de qualificação do CRM.'
    ]
  },
  {
    title: 'Protocolo prático de 30 dias',
    paragraphs: [
      'Nos primeiros dias, valide eventos e respostas técnicas. Depois, acompanhe páginas e fontes sem alterar continuamente a estrutura. Ao final de quatro semanas, compare volume, qualidade e origem dos contatos.',
      'A decisão não deve ser baseada em um único indicador. Mais tráfego com menos leads pode revelar desalinhamento de intenção. Menos tráfego com maior qualificação pode ser uma melhora comercial. O objetivo é encontrar a combinação que aproxima pesquisa, mensagem e atendimento.'
    ]
  }
];

export default function MeasureSiteOpportunitiesArticle() {
  return (
    <EditorialArticlePage
      slug="como-medir-site-gera-oportunidades"
      title="Como medir se um site realmente gera oportunidades comerciais"
      metaDescription="Aprenda a medir um site da impressão no Google ao lead confirmado, separando cliques, eventos, origem, qualificação e resultado comercial."
      category="MENSURAÇÃO E CONVERSÃO"
      dateLabel="28 JUL, 2026"
      datePublished="2026-07-28"
      dateModified="2026-07-28"
      introduction="Um site não deve ser avaliado apenas por visitas. A medição correta conecta visibilidade, comportamento, contato confirmado, qualificação e avanço comercial sem transformar cliques em resultados que ainda não existem."
      directAnswer="Um site gera oportunidades quando consegue atribuir a origem da visita, registrar a ação de contato somente após confirmação técnica e relacionar esse lead à qualificação ou ao resultado comercial. Tráfego, rolagem e clique em botão são etapas do funil, não prova isolada de oportunidade."
      sections={sections}
      references={references}
      relatedLinks={[
        { label: 'Case de rastreamento de origem', path: '/cases/funil-digital-rastreamento-origem' },
        { label: 'Site institucional ou landing page', path: '/insights/site-institucional-ou-landing-page' },
        { label: 'Serviço de criação de sites', path: '/servicos/criacao-de-sites' },
        { label: 'Serviço de automação com IA', path: '/servicos/automacao-com-ia' }
      ]}
      keywords={['Mensuração de sites', 'GA4', 'Generate lead', 'Search Console', 'Rastreamento de origem', 'UTM', 'Qualificação de leads']}
    />
  );
}
