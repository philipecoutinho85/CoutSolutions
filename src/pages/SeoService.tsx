import { BarChart3, MapPin, Search } from 'lucide-react';
import ServicePageTemplate from '../components/ServicePageTemplate';

export default function SeoService() {
  return (
    <ServicePageTemplate
      eyebrow="SEO local e técnico"
      icon={Search}
      title="SEO em Niterói para empresas que querem aparecer no Google"
      description="A Cout Solutions estrutura páginas, conteúdo, arquitetura técnica e sinais locais para transformar seu site em um canal real de aquisição orgânica."
      canonicalUrl="https://www.coutsolutions.com.br/servicos/seo"
      metaTitle="SEO em Niterói | Posicionamento Orgânico no Google — Cout Solutions"
      metaDescription="Serviço de SEO local e técnico em Niterói para empresas que querem aparecer no Google com estratégia, conteúdo, performance e otimização contínua."
      ctaLabel="Solicitar diagnóstico SEO"
      features={[
        {
          icon: Search,
          title: 'Auditoria técnica',
          description: 'Revisamos indexação, canonical, sitemap, robots, headings, performance e estrutura de URLs para remover barreiras de rastreamento.'
        },
        {
          icon: MapPin,
          title: 'SEO local',
          description: 'Criamos páginas e conteúdos para buscas regionais em Niterói, São Gonçalo, Maricá e Rio de Janeiro com foco em intenção comercial.'
        },
        {
          icon: BarChart3,
          title: 'Conteúdo estratégico',
          description: 'Organizamos clusters de conteúdo para conectar artigos, páginas de serviço, páginas locais e CTAs de diagnóstico.'
        }
      ]}
      included={[
        'Pesquisa de palavras-chave por serviço, cidade e intenção de busca',
        'Correção de titles, descriptions, H1, H2 e links internos',
        'Arquitetura de páginas comerciais e páginas locais',
        'Otimização de sitemap, robots, canonical e dados estruturados',
        'Planejamento de conteúdo para blog e páginas de apoio',
        'Monitoramento por Google Search Console e evolução de consultas'
      ]}
      audience={[
        'Empresas locais que precisam aparecer para buscas com intenção comercial no Google',
        'Negócios que já possuem site, mas não recebem tráfego orgânico qualificado',
        'Prestadores de serviço que querem fortalecer presença em Niterói, RJ e região',
        'Empresas que precisam organizar conteúdo, páginas locais e autoridade digital'
      ]}
      problems={[
        'Site publicado, mas sem páginas suficientes para competir nas buscas',
        'Titles, descriptions, headings e conteúdos pouco alinhados à intenção do usuário',
        'Baixa clareza sobre quais termos realmente geram oportunidades comerciais',
        'Falta de acompanhamento pelo Search Console e ausência de rotina de otimização'
      ]}
      faq={[
        {
          question: 'Quanto tempo leva para SEO começar a gerar resultado?',
          answer: 'SEO costuma ser uma estratégia de médio prazo. Os primeiros sinais podem aparecer em semanas, mas ganhos consistentes dependem de conteúdo, autoridade, ajustes técnicos e acompanhamento contínuo.'
        },
        {
          question: 'SEO substitui tráfego pago?',
          answer: 'Não necessariamente. SEO constrói presença orgânica e reduz dependência de mídia ao longo do tempo. Tráfego pago pode acelerar demanda enquanto o SEO ganha maturidade.'
        },
        {
          question: 'A Cout Solutions faz SEO local em Niterói?',
          answer: 'Sim. A estrutura considera buscas locais, páginas por serviço, sinais regionais, conteúdo comercial e oportunidades para Niterói, São Gonçalo, Maricá e Rio de Janeiro.'
        },
        {
          question: 'Preciso criar novas páginas para melhorar SEO?',
          answer: 'Na maioria dos casos, sim. Páginas específicas por serviço e intenção de busca ajudam o Google a entender melhor a oferta e aumentam a chance de ranquear para termos comerciais.'
        }
      ]}
      relatedLinks={[
        { label: 'Criação de Sites', path: '/servicos/criacao-de-sites' },
        { label: 'Tráfego Pago', path: '/servicos/trafego-pago' },
        { label: 'Automação com IA', path: '/servicos/automacao-com-ia' }
      ]}
    />
  );
}
