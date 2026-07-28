import EditorialArticlePage from '../components/EditorialArticlePage';

const references = [
  {
    label: 'Google Analytics: eventos recomendados para geração de leads',
    url: 'https://support.google.com/analytics/answer/9267735?hl=pt-BR'
  },
  {
    label: 'Google Analytics: como medir eventos principais',
    url: 'https://support.google.com/analytics/answer/12946393?hl=pt-BR'
  },
  {
    label: 'Google Search Console: relatório de performance',
    url: 'https://support.google.com/webmasters/answer/7576553?hl=pt-BR'
  },
  {
    label: 'Google Search Central: recursos de IA e seu site',
    url: 'https://developers.google.com/search/docs/appearance/ai-features?hl=pt-br'
  }
];

const sections = [
  {
    title: 'A diferença principal está no número de decisões',
    paragraphs: [
      'Uma landing page concentra atenção em uma oferta, uma ação e um público. O site institucional precisa organizar diferentes serviços, provas, perguntas e caminhos de navegação sem perder clareza.',
      'Isso significa que a landing page reduz opções para aumentar foco. O site amplia contexto para construir confiança e atender pessoas em estágios diferentes da decisão.'
    ]
  },
  {
    title: 'Quando a landing page tende a ser a melhor escolha',
    paragraphs: [
      'A landing page faz sentido quando a empresa possui uma campanha, uma oferta delimitada e uma ação principal. Ela também facilita testar mensagem, formulário e audiência sem alterar toda a arquitetura institucional.'
    ],
    bullets: [
      'Campanha de Google Ads ou Meta Ads com uma oferta específica.',
      'Inscrição em evento, recrutamento, lista de espera ou lançamento.',
      'Captação para um único serviço com público e promessa bem definidos.',
      'Teste de posicionamento antes de expandir o site.',
      'Necessidade de medir uma jornada curta com menos distrações.'
    ]
  },
  {
    title: 'Quando o site institucional é indispensável',
    paragraphs: [
      'O site institucional é a base quando a empresa precisa explicar quem é, apresentar vários serviços, responder dúvidas, organizar conteúdos e construir presença orgânica ao longo do tempo.',
      'Ele também oferece uma estrutura mais adequada para pesquisas diferentes. Uma pessoa pode chegar procurando o nome da empresa, um serviço, uma localização, um case ou uma resposta técnica.'
    ],
    bullets: [
      'Empresa com mais de um serviço ou público.',
      'Venda que exige confiança, comparação e pesquisa.',
      'Estratégia de SEO com páginas por intenção.',
      'Necessidade de cases, autoria, conteúdos e informações institucionais.',
      'Operação que precisa ser compreendida por buscadores e sistemas de IA.'
    ]
  },
  {
    title: 'A decisão deve considerar a origem do tráfego',
    paragraphs: [
      'Tráfego pago costuma funcionar melhor quando anúncio, promessa e página seguem a mesma linha. Nesse cenário, enviar o usuário para uma homepage genérica pode aumentar o esforço necessário para encontrar a oferta.',
      'Na busca orgânica, a pessoa pode entrar por diferentes páginas. O site precisa oferecer profundidade, links internos e respostas relacionadas. A landing page isolada pode converter uma campanha, mas raramente substitui toda a estrutura de autoridade.'
    ]
  },
  {
    title: 'Como medir sem favorecer artificialmente uma opção',
    paragraphs: [
      'A comparação precisa usar o mesmo objetivo comercial. Não faz sentido comparar uma landing page de campanha com a homepage usando apenas taxa de conversão, porque o público, a intenção e o nível de conhecimento são diferentes.',
      'Avalie a qualidade do lead, a origem, o custo da aquisição quando houver mídia, a taxa de conclusão e o avanço no processo comercial. O evento generate_lead deve ocorrer somente após a confirmação da submissão.'
    ],
    bullets: [
      'Visitas por origem e campanha.',
      'Interações com CTA separadas de leads confirmados.',
      'Taxa de conclusão do formulário.',
      'Qualificação e motivo de desqualificação.',
      'Tempo entre visita, contato e resposta comercial.'
    ]
  },
  {
    title: 'A arquitetura híbrida costuma ser mais eficiente',
    paragraphs: [
      'Muitas empresas não precisam escolher definitivamente entre site e landing page. O site funciona como base institucional e orgânica. As landing pages atendem campanhas, ofertas ou públicos específicos.',
      'Nesse modelo, as páginas compartilham identidade, mensuração e regras de dados, mas mantêm objetivos distintos. O site prova que a empresa existe e possui repertório. A landing page reduz a jornada para uma ação específica.'
    ]
  },
  {
    title: 'Erros comuns na escolha',
    paragraphs: [
      'Criar uma landing page antes de definir oferta produz uma página curta, mas não necessariamente clara. Construir um site grande sem hierarquia pode gerar volume de conteúdo sem direção comercial.',
      'Outro erro é usar resultados de campanha como prova permanente. Uma página pode funcionar para uma audiência e falhar para outra. A arquitetura deve permitir revisão de mensagem, formulário e origem sem apagar o histórico.'
    ],
    bullets: [
      'Enviar todos os anúncios para a homepage.',
      'Criar uma página diferente para cada pequena variação de palavra-chave.',
      'Duplicar conteúdo entre site e landing pages.',
      'Não configurar canonical, eventos e UTMs.',
      'Medir somente quantidade de leads, sem avaliar qualidade.'
    ]
  },
  {
    title: 'Matriz de decisão objetiva',
    paragraphs: [
      'Escolha landing page quando houver uma oferta, um público e uma ação principal. Escolha site institucional quando a empresa precisar sustentar reputação, múltiplas intenções e descoberta orgânica. Use os dois quando existir uma base institucional e campanhas recorrentes.',
      'O formato não deve ser decidido pela aparência. A decisão correta nasce da jornada, da origem do tráfego, do nível de confiança exigido e da capacidade de medir o contato até o resultado comercial.'
    ]
  }
];

export default function SiteVsLandingPageArticle() {
  return (
    <EditorialArticlePage
      slug="site-institucional-ou-landing-page"
      title="Site institucional ou landing page: qual é melhor para gerar leads?"
      metaDescription="Compare site institucional e landing page por objetivo, origem do tráfego, SEO, confiança, mensuração e qualidade dos leads."
      category="SITES E CONVERSÃO"
      dateLabel="28 JUL, 2026"
      datePublished="2026-07-28"
      dateModified="2026-07-28"
      introduction="A escolha entre site institucional e landing page não deve ser feita por preferência estética. Cada formato resolve uma parte diferente da jornada e precisa ser avaliado pelo objetivo comercial."
      directAnswer="A landing page é mais adequada para uma oferta, campanha e ação específicas. O site institucional é melhor para construir confiança, organizar vários serviços, sustentar SEO e responder diferentes intenções. Empresas com aquisição recorrente normalmente precisam dos dois, conectados pela mesma mensuração."
      sections={sections}
      references={references}
      relatedLinks={[
        { label: 'Case de landing page integrada ao CRM', path: '/cases/landing-page-integrada-crm' },
        { label: 'Como medir oportunidades do site', path: '/insights/como-medir-site-gera-oportunidades' },
        { label: 'Criação de sites em Niterói', path: '/criacao-de-sites-em-niteroi' },
        { label: 'Serviço geral de criação de sites', path: '/servicos/criacao-de-sites' }
      ]}
      keywords={['Site institucional', 'Landing page', 'Geração de leads', 'SEO', 'Tráfego pago', 'Conversão', 'Mensuração']}
    />
  );
}
