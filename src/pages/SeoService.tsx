import { BarChart3, MapPin, Search } from 'lucide-react';
import ServicePageTemplate from '../components/ServicePageTemplate';

export default function SeoService() {
  return (
    <ServicePageTemplate
      eyebrow="SEO técnico, local e comercial"
      icon={Search}
      title="Serviço de SEO para empresas que querem ampliar presença orgânica"
      description="A Cout Solutions estrutura páginas, conteúdo, arquitetura técnica e mensuração para transformar o site em um canal de aquisição orgânica com intenções de busca bem definidas."
      canonicalUrl="https://www.coutsolutions.com.br/servicos/seo"
      metaTitle="Serviço de SEO e Presença no Google | Cout Solutions"
      metaDescription="Serviço de SEO técnico, SEO local, conteúdo e páginas comerciais para empresas que precisam ampliar visibilidade orgânica e gerar demanda qualificada."
      ctaLabel="Solicitar diagnóstico SEO"
      features={[
        {
          icon: Search,
          title: 'Auditoria técnica',
          description: 'Revisamos indexação, canonical, sitemap, robots, headings, performance e estrutura de URLs para remover barreiras de rastreamento.'
        },
        {
          icon: MapPin,
          title: 'SEO local quando existe intenção regional',
          description: 'Estruturamos páginas locais somente quando a empresa realmente atende a região e existe uma intenção de busca distinta que justifique a URL.'
        },
        {
          icon: BarChart3,
          title: 'Conteúdo e mensuração',
          description: 'Organizamos clusters de conteúdo e acompanhamos Search Console, páginas e consultas para priorizar melhorias com base em dados.'
        }
      ]}
      included={[
        'Pesquisa de palavras-chave por serviço, problema e intenção de busca',
        'Correção de titles, descriptions, H1, H2 e links internos',
        'Arquitetura de páginas comerciais, conteúdos e páginas locais quando necessárias',
        'Otimização de sitemap, robots, canonical e dados estruturados',
        'Planejamento de conteúdo para páginas de apoio e autoridade temática',
        'Monitoramento por Google Search Console e evolução de consultas'
      ]}
      audience={[
        'Empresas que precisam ampliar presença orgânica em buscas relevantes para seus serviços',
        'Negócios que já possuem site, mas não recebem tráfego orgânico qualificado',
        'Prestadores de serviço que precisam organizar páginas comerciais e conteúdo por intenção',
        'Empresas que querem reduzir ambiguidades entre páginas e acompanhar SEO com dados reais'
      ]}
      problems={[
        'Site publicado, mas sem arquitetura clara para cada intenção de busca',
        'Titles, descriptions, headings e conteúdos pouco alinhados ao que o usuário procura',
        'Páginas diferentes competindo pela mesma consulta ou páginas amplas demais',
        'Falta de acompanhamento pelo Search Console e ausência de rotina de otimização'
      ]}
      faq={[
        {
          question: 'Quanto tempo leva para SEO começar a gerar resultado?',
          answer: 'Não existe prazo garantido. Os primeiros sinais podem aparecer em semanas, mas ganhos consistentes dependem do ponto de partida, da concorrência, da qualidade das páginas, da indexação, da autoridade e do acompanhamento contínuo.'
        },
        {
          question: 'SEO substitui tráfego pago?',
          answer: 'Não necessariamente. SEO constrói presença orgânica ao longo do tempo. Tráfego pago pode acelerar aquisição enquanto a presença orgânica amadurece, desde que os dois canais sejam medidos separadamente.'
        },
        {
          question: 'A Cout Solutions faz SEO local?',
          answer: 'Sim. Quando existe intenção regional real, a estratégia pode incluir páginas locais específicas. Para empresas que procuram SEO em Niterói, existe uma página dedicada a essa intenção para evitar misturar o serviço geral com a busca local.'
        },
        {
          question: 'Preciso criar novas páginas para melhorar SEO?',
          answer: 'Nem sempre. Primeiro é necessário verificar se uma página existente já atende à intenção. Nova URL só deve ser criada quando existe uma necessidade de busca suficientemente distinta e quando ela não provoca sobreposição com páginas já publicadas.'
        }
      ]}
      relatedLinks={[
        { label: 'SEO em Niterói', path: '/seo-em-niteroi' },
        { label: 'Criação de Sites', path: '/servicos/criacao-de-sites' },
        { label: 'Tráfego Pago', path: '/servicos/trafego-pago' },
        { label: 'Automação com IA', path: '/servicos/automacao-com-ia' }
      ]}
    />
  );
}
