import { Layers, Smartphone, Zap } from 'lucide-react';
import ServicePageTemplate from '../components/ServicePageTemplate';

export default function MobileAppsService() {
  return (
    <ServicePageTemplate
      eyebrow="Aplicativos sob demanda"
      icon={Smartphone}
      title="Aplicativos mobile para empresas que querem transformar ideias em produtos digitais"
      description="Criamos aplicativos mobile sob demanda para melhorar atendimento, operação, relacionamento, vendas e experiências digitais no celular."
      canonicalUrl="https://www.coutsolutions.com.br/servicos/aplicativos-mobile"
      metaTitle="Aplicativos Mobile para Empresas | Cout Solutions"
      metaDescription="Desenvolvimento de aplicativos mobile sob demanda para empresas que precisam transformar ideias, processos e serviços em experiências digitais para celular."
      ctaLabel="Solicitar diagnóstico de aplicativo"
      features={[
        {
          icon: Layers,
          title: 'Produto com propósito',
          description: 'Antes de desenvolver, organizamos objetivo, público, fluxo, funcionalidades e valor real do aplicativo.'
        },
        {
          icon: Smartphone,
          title: 'Experiência mobile',
          description: 'Pensamos navegação, telas e jornada para que a experiência seja clara, rápida e útil no celular.'
        },
        {
          icon: Zap,
          title: 'Integração e escala',
          description: 'O aplicativo pode se conectar a formulários, sistemas, automações, banco de dados e canais comerciais.'
        }
      ]}
      included={[
        'Planejamento de aplicativo alinhado ao modelo de negócio',
        'Prototipagem de telas, fluxo de navegação e experiência mobile',
        'Aplicativos para atendimento, relacionamento, vendas ou operação interna',
        'Integração com formulários, sistemas, bancos de dados e automações',
        'Arquitetura pensada para performance, escalabilidade e manutenção',
        'Estratégia de lançamento, validação e evolução do produto digital'
      ]}
      audience={[
        'Empresas que querem transformar uma ideia em produto digital validável',
        'Negócios que precisam melhorar atendimento, relacionamento ou experiência do cliente no celular',
        'Operações que desejam criar aplicativos internos para organizar processos',
        'Empresas que precisam conectar app, banco de dados, formulários e automações'
      ]}
      problems={[
        'Ideias de aplicativo sem clareza de escopo, fluxo e prioridade',
        'Processos que poderiam ser resolvidos com uma experiência mobile simples',
        'Falta de protótipo ou validação antes de investir no desenvolvimento',
        'Aplicativos desconectados do modelo de negócio e dos canais comerciais'
      ]}
      faq={[
        {
          question: 'Todo negócio precisa de um aplicativo?',
          answer: 'Não. O aplicativo faz sentido quando resolve uma necessidade real de atendimento, operação, relacionamento, recorrência ou experiência mobile que um site sozinho não atende bem.'
        },
        {
          question: 'Antes de desenvolver, é possível validar a ideia?',
          answer: 'Sim. O ideal é começar com escopo, jornada, protótipo e validação das funcionalidades essenciais antes de investir em desenvolvimento completo.'
        },
        {
          question: 'O aplicativo pode integrar com sistemas existentes?',
          answer: 'Sim. Dependendo da arquitetura, o app pode se conectar a banco de dados, formulários, automações, sistemas internos e canais comerciais.'
        },
        {
          question: 'Qual é o primeiro passo para criar um aplicativo?',
          answer: 'O primeiro passo é entender objetivo, público, problema, funcionalidades, modelo de uso e o valor prático que o app entregará para a empresa ou cliente.'
        }
      ]}
      relatedLinks={[
        { label: 'Automação com IA', path: '/servicos/automacao-com-ia' },
        { label: 'Soluções em Nuvem', path: '/servicos/solucoes-em-nuvem' },
        { label: 'Criação de Sites', path: '/servicos/criacao-de-sites' }
      ]}
    />
  );
}
