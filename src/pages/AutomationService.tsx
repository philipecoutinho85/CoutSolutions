import { Bot, Cpu, Workflow } from 'lucide-react';
import ServicePageTemplate from '../components/ServicePageTemplate';

export default function AutomationService() {
  return (
    <ServicePageTemplate
      eyebrow="IA aplicada a negócios"
      icon={Bot}
      title="Automação com IA para empresas que querem ganhar produtividade"
      description="Implementamos soluções práticas de inteligência artificial para reduzir tarefas repetitivas, melhorar atendimento e organizar processos comerciais."
      canonicalUrl="https://www.coutsolutions.com.br/servicos/automacao-com-ia"
      metaTitle="Automação com IA para Empresas | Cout Solutions"
      metaDescription="Automação com inteligência artificial para atendimento, marketing, vendas, processos internos e ganho de produtividade em pequenas e médias empresas."
      ctaLabel="Solicitar diagnóstico de automação"
      features={[
        {
          icon: Workflow,
          title: 'Processos mais leves',
          description: 'Mapeamos gargalos e transformamos rotinas repetitivas em fluxos digitais mais simples, rastreáveis e produtivos.'
        },
        {
          icon: Bot,
          title: 'IA útil no dia a dia',
          description: 'Aplicamos IA em atendimento, triagem, conteúdo, organização, suporte comercial e rotinas internas.'
        },
        {
          icon: Cpu,
          title: 'Tecnologia integrada',
          description: 'Conectamos ferramentas, formulários, planilhas e canais para reduzir retrabalho e melhorar a velocidade da operação.'
        }
      ]}
      included={[
        'Mapeamento de processos repetitivos e gargalos operacionais',
        'Automações para atendimento, marketing, vendas e organização interna',
        'Assistentes com IA para suporte, triagem e produtividade',
        'Integração entre formulários, CRM, planilhas e ferramentas digitais',
        'Fluxos para reduzir trabalho manual e acelerar respostas',
        'Implementação com foco em utilidade prática, não em complexidade desnecessária'
      ]}
      audience={[
        'Empresas com tarefas manuais repetitivas que consomem tempo da equipe',
        'Negócios que recebem leads, mensagens ou solicitações e precisam organizar o atendimento',
        'Operações que usam muitas planilhas, formulários e ferramentas desconectadas',
        'Empresas que querem aplicar IA com foco prático, não apenas como tendência'
      ]}
      problems={[
        'Retrabalho manual em tarefas que poderiam ser automatizadas',
        'Atendimento lento ou desorganizado por falta de triagem e fluxo',
        'Informações espalhadas entre canais, formulários, planilhas e sistemas',
        'Uso de IA sem processo, sem objetivo e sem impacto operacional claro'
      ]}
      faq={[
        {
          question: 'Automação com IA serve para pequenas empresas?',
          answer: 'Sim. Pequenas e médias empresas podem usar automações para atendimento, captação, triagem, organização de informações e redução de tarefas manuais.'
        },
        {
          question: 'Preciso trocar meus sistemas atuais?',
          answer: 'Nem sempre. Muitas automações podem conectar ferramentas já utilizadas pela empresa, como formulários, planilhas, CRM, WhatsApp e e-mail.'
        },
        {
          question: 'A IA substitui pessoas na operação?',
          answer: 'A proposta é reduzir tarefas repetitivas e liberar tempo da equipe para decisões, atendimento qualificado e atividades comerciais mais importantes.'
        },
        {
          question: 'Como começa um projeto de automação?',
          answer: 'O primeiro passo é mapear processos, identificar gargalos e escolher automações simples que gerem ganho prático antes de evoluir para fluxos mais complexos.'
        }
      ]}
      relatedLinks={[
        { label: 'Criação de Sites', path: '/servicos/criacao-de-sites' },
        { label: 'Tráfego Pago', path: '/servicos/trafego-pago' },
        { label: 'Soluções em Nuvem', path: '/servicos/solucoes-em-nuvem' }
      ]}
    />
  );
}
