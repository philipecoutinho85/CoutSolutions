import { Globe, Layout, Search } from 'lucide-react';
import ServicePageTemplate from '../components/ServicePageTemplate';

export default function SitesService() {
  return (
    <ServicePageTemplate
      eyebrow="Sites e landing pages"
      icon={Globe}
      title="Criação de sites profissionais e landing pages para empresas"
      description="Desenvolvemos sites empresariais e landing pages pensados para serem encontrados, entendidos e convertidos. Não é apenas layout: é estrutura comercial para empresas de qualquer região."
      canonicalUrl="https://www.coutsolutions.com.br/servicos/criacao-de-sites"
      metaTitle="Criação de Sites Profissionais e Landing Pages | Cout Solutions"
      metaDescription="Sites profissionais e landing pages para empresas, com arquitetura comercial, SEO técnico, experiência mobile, formulários e mensuração de conversões."
      ctaLabel="Solicitar orçamento de site"
      features={[
        {
          icon: Layout,
          title: 'Estrutura comercial',
          description: 'Organizamos a mensagem, os serviços, os diferenciais e as chamadas para contato para que o site venda com clareza.'
        },
        {
          icon: Search,
          title: 'SEO desde a base',
          description: 'Cada página nasce com objetivo, URL, title, description, H1, conteúdo rastreável e intenção de busca definida.'
        },
        {
          icon: Globe,
          title: 'Presença profissional',
          description: 'Um site bom precisa transmitir confiança antes do primeiro contato comercial e funcionar bem no mobile.'
        }
      ]}
      included={[
        'Criação de sites institucionais profissionais',
        'Landing pages para campanhas e captação de leads',
        'Estrutura de SEO desde a arquitetura da página',
        'Copy, hierarquia visual e clareza da proposta de valor',
        'Responsividade e boa experiência no mobile',
        'Integração com WhatsApp, formulários e canais comerciais'
      ]}
      audience={[
        'Empresas que ainda dependem apenas de redes sociais para gerar autoridade',
        'Negócios que precisam de um site profissional para apresentar serviços e diferenciais',
        'Empresas que investem em tráfego pago e precisam de páginas de destino melhores',
        'Prestadores de serviço que querem ranquear no Google com páginas comerciais estruturadas'
      ]}
      problems={[
        'Site bonito, mas sem clareza comercial e sem estratégia de conversão',
        'Páginas sem SEO básico, title, description, H1 e arquitetura de conteúdo',
        'Experiência ruim no celular ou carregamento que prejudica a navegação',
        'Falta de integração com WhatsApp, formulário e canais de atendimento'
      ]}
      faq={[
        {
          question: 'Um site novo já nasce pronto para SEO?',
          answer: 'Ele deve nascer com a base correta: arquitetura, URLs, headings, title, description, conteúdo rastreável e boa experiência mobile. Isso não garante ranqueamento imediato, mas evita começar com problemas técnicos.'
        },
        {
          question: 'Qual a diferença entre site institucional e landing page?',
          answer: 'O site institucional apresenta a empresa, serviços, autoridade e canais de contato. A landing page é mais direta e costuma focar uma campanha, oferta ou conversão específica.'
        },
        {
          question: 'A Cout Solutions cria sites para empresas de Niterói?',
          answer: 'Sim. A página específica de criação de sites em Niterói aprofunda a intenção local, enquanto esta página apresenta o serviço geral para empresas de qualquer região.'
        },
        {
          question: 'Preciso ter conteúdo pronto antes de criar o site?',
          answer: 'Não necessariamente. A Cout Solutions pode ajudar a estruturar a mensagem, organizar os serviços, criar hierarquia de conteúdo e orientar a copy da página.'
        }
      ]}
      relatedLinks={[
        { label: 'Criação de Sites em Niterói', path: '/criacao-de-sites-em-niteroi' },
        { label: 'SEO Local', path: '/servicos/seo' },
        { label: 'Tráfego Pago', path: '/servicos/trafego-pago' },
        { label: 'Automação com IA', path: '/servicos/automacao-com-ia' }
      ]}
    />
  );
}
