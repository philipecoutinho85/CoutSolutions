import { BarChart3, Target, TrendingUp } from 'lucide-react';
import ServicePageTemplate from '../components/ServicePageTemplate';

export default function TrafficService() {
  return (
    <ServicePageTemplate
      eyebrow="Performance e mídia paga"
      icon={Target}
      title="Tráfego pago para empresas que precisam vender com previsibilidade"
      description="Planejamos campanhas com estratégia, segmentação, criativos, landing pages e leitura de dados para reduzir desperdício e aumentar conversão."
      canonicalUrl="https://www.coutsolutions.com.br/servicos/trafego-pago"
      metaTitle="Tráfego Pago para Empresas | Google Ads e Meta Ads — Cout Solutions"
      metaDescription="Gestão de tráfego pago para empresas que precisam gerar leads, vendas e oportunidades com campanhas estruturadas em Google Ads e Meta Ads."
      ctaLabel="Solicitar diagnóstico de mídia"
      features={[
        {
          icon: Target,
          title: 'Campanhas com objetivo',
          description: 'Cada campanha precisa de público, oferta, mensagem, página de destino e métrica de decisão.'
        },
        {
          icon: TrendingUp,
          title: 'Otimização contínua',
          description: 'Acompanhamos dados para ajustar verba, públicos, criativos, posicionamentos e páginas de conversão.'
        },
        {
          icon: BarChart3,
          title: 'Leitura comercial',
          description: 'Não olhamos só cliques. O foco é oportunidade qualificada, custo por lead, conversão e retorno comercial.'
        }
      ]}
      included={[
        'Planejamento de campanhas em Google Ads e Meta Ads',
        'Estruturação de funil, públicos, criativos e páginas de destino',
        'Mensuração de conversões e leitura de dados comerciais',
        'Otimização de CPL, CPA, CTR e qualidade dos leads',
        'Integração entre tráfego pago, site, landing page e atendimento',
        'Relatórios objetivos para tomada de decisão'
      ]}
      audience={[
        'Empresas que precisam gerar leads com previsibilidade e mensuração',
        'Negócios que já anunciam, mas não sabem onde estão desperdiçando verba',
        'Empresas que precisam integrar campanhas com landing pages e atendimento',
        'Times comerciais que precisam de oportunidades mais qualificadas'
      ]}
      problems={[
        'Campanhas com cliques, mas sem conversão comercial relevante',
        'Ausência de rastreamento claro de leads, formulários, WhatsApp e eventos',
        'Criativos, públicos e páginas desalinhados com a intenção do cliente',
        'Decisões tomadas por achismo em vez de dados de campanha e funil'
      ]}
      faq={[
        {
          question: 'Tráfego pago gera resultado rápido?',
          answer: 'Pode gerar sinais mais rápidos do que SEO, mas depende da oferta, página, criativos, segmentação, verba e acompanhamento. Campanha sem estrutura tende a desperdiçar investimento.'
        },
        {
          question: 'A Cout Solutions trabalha com Google Ads e Meta Ads?',
          answer: 'Sim. A gestão pode considerar Google Ads, Meta Ads, páginas de destino, mensuração de conversões, leitura de funil e ajustes contínuos.'
        },
        {
          question: 'Preciso de landing page para anunciar?',
          answer: 'Na maioria dos casos, sim. Uma página alinhada à campanha aumenta clareza, reduz dispersão e melhora a chance de conversão.'
        },
        {
          question: 'Como saber se a campanha está dando certo?',
          answer: 'É necessário acompanhar métricas como custo por lead, taxa de conversão, qualidade dos contatos, origem das oportunidades e impacto no processo comercial.'
        }
      ]}
      relatedLinks={[
        { label: 'Tráfego Pago em Niterói', path: '/trafego-pago-em-niteroi' },
        { label: 'Criação de Sites', path: '/servicos/criacao-de-sites' },
        { label: 'SEO', path: '/servicos/seo' },
        { label: 'Automação com IA', path: '/servicos/automacao-com-ia' }
      ]}
    />
  );
}
