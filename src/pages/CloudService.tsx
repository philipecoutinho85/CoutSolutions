import { Cloud, Database, ShieldCheck } from 'lucide-react';
import ServicePageTemplate from '../components/ServicePageTemplate';

export default function CloudService() {
  return (
    <ServicePageTemplate
      eyebrow="Infraestrutura digital"
      icon={Cloud}
      title="Soluções em nuvem para empresas que precisam de estrutura digital segura e escalável"
      description="Planejamos e organizamos infraestrutura, integrações, sistemas e ambientes digitais para empresas que precisam operar com mais estabilidade e inteligência."
      canonicalUrl="https://www.coutsolutions.com.br/servicos/solucoes-em-nuvem"
      metaTitle="Soluções em Nuvem para Empresas | Cout Solutions"
      metaDescription="Soluções em nuvem para empresas que precisam estruturar sistemas, integrações, banco de dados, automações e infraestrutura digital com segurança."
      ctaLabel="Solicitar diagnóstico em nuvem"
      features={[
        {
          icon: Cloud,
          title: 'Ambientes digitais',
          description: 'Organizamos ambientes para sites, sistemas, aplicações, integrações e projetos digitais em crescimento.'
        },
        {
          icon: Database,
          title: 'Dados e integrações',
          description: 'Conectamos ferramentas, formulários, bancos de dados e fluxos para reduzir retrabalho operacional.'
        },
        {
          icon: ShieldCheck,
          title: 'Segurança e manutenção',
          description: 'A estrutura precisa ser pensada para estabilidade, evolução e menor risco técnico no dia a dia.'
        }
      ]}
      included={[
        'Diagnóstico da infraestrutura digital atual da empresa',
        'Planejamento de arquitetura em nuvem conforme o estágio do negócio',
        'Integração entre site, sistemas, formulários, banco de dados e automações',
        'Organização de ambientes para aplicações, landing pages e sistemas internos',
        'Apoio técnico para escalabilidade, segurança e manutenção operacional',
        'Estruturação de soluções digitais sob medida com foco em estabilidade'
      ]}
      audience={[
        'Empresas que precisam organizar sistemas, sites, dados e integrações em uma estrutura mais confiável',
        'Negócios que estão crescendo e precisam reduzir risco técnico na operação digital',
        'Empresas que usam múltiplas ferramentas e precisam conectá-las com mais inteligência',
        'Projetos digitais que precisam de base técnica para escalar com mais estabilidade'
      ]}
      problems={[
        'Ferramentas desconectadas que geram retrabalho e perda de informação',
        'Ambientes digitais improvisados, difíceis de manter ou de evoluir',
        'Falta de organização entre site, banco de dados, formulários e automações',
        'Risco de instabilidade por ausência de planejamento técnico e manutenção'
      ]}
      faq={[
        {
          question: 'Toda empresa precisa migrar para nuvem?',
          answer: 'Nem sempre. O primeiro passo é avaliar a estrutura atual, os riscos, as integrações necessárias e o nível de maturidade digital da operação.'
        },
        {
          question: 'Soluções em nuvem ajudam pequenas empresas?',
          answer: 'Sim. Mesmo operações menores podem ganhar organização, segurança, integração e escala quando seus sistemas e processos digitais são bem estruturados.'
        },
        {
          question: 'O trabalho envolve segurança digital?',
          answer: 'A estrutura considera boas práticas de organização, estabilidade, controle de acesso e redução de riscos técnicos, respeitando o escopo de cada projeto.'
        },
        {
          question: 'Nuvem se conecta com automações e IA?',
          answer: 'Sim. Uma infraestrutura bem organizada facilita integrações com formulários, bancos de dados, automações, assistentes e fluxos inteligentes.'
        }
      ]}
      relatedLinks={[
        { label: 'Automação com IA', path: '/servicos/automacao-com-ia' },
        { label: 'Aplicativos Mobile', path: '/servicos/aplicativos-mobile' },
        { label: 'Criação de Sites', path: '/servicos/criacao-de-sites' }
      ]}
    />
  );
}
