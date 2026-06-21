import CityMarketingPage from '../components/CityMarketingPage';
import { Target, Globe, Search, TrendingUp, Cpu } from 'lucide-react';

export default function MarketingMarica() {
  return (
    <CityMarketingPage
      cityName="Maricá"
      routePath="/agencia-de-marketing-em-marica"
      metaTitle="Agência de Marketing em Maricá | Cout Solutions"
      metaDescription="Agência de marketing em Maricá para empresas que precisam de site profissional, SEO local, tráfego pago, estratégia digital e automações com IA."
      badge="Atendimento Estratégico em Maricá"
      heroTitle={'Agência de Marketing em Maricá para negócios que querem crescer com <span class="text-[#fd3661]">visibilidade local</span>'}
      heroDescription="A Cout Solutions ajuda empresas de Maricá a organizar presença digital, aparecer no Google, criar sites profissionais e transformar buscas locais em contatos comerciais mais qualificados."
      heroNote="Estratégia para empresas do Centro, Itaipuaçu, Inoã, Ponta Negra, São José do Imbassaí e região."
      contextTitle="Por que contar com uma agência de marketing em Maricá"
      contextText="Maricá vive uma expansão urbana e comercial que muda a forma como moradores procuram serviços. Itaipuaçu, Inoã, Centro, Ponta Negra e São José do Imbassaí concentram perfis diferentes de consumo, com negócios de alimentação, saúde, educação, serviços residenciais, turismo e comércio de conveniência. O cliente quer encontrar opções perto de casa, comparar confiança e chamar rapidamente. Por isso, site, Google, conteúdo local e atendimento digital precisam trabalhar juntos."
      servicesIntro="Para empresas de Maricá, o trabalho digital precisa valorizar presença local, clareza de oferta e canais de contato simples. Estruturamos sites, SEO, campanhas e automações para transformar interesse regional em oportunidades reais."
      differentiationTitle="Marketing para uma cidade em expansão, não texto genérico"
      differentiationText="Maricá não pode ser tratada como uma extensão genérica de Niterói ou do Rio. A busca de quem mora em Itaipuaçu é diferente da jornada de quem procura um serviço no Centro ou avalia uma opção próxima a Inoã. A Cout Solutions constrói páginas, mensagens e campanhas considerando bairro, deslocamento, perfil do serviço e intenção de busca."
      authorityTitle="Atuação no mercado desde 2015"
      authorityText="A experiência em projetos digitais permite conduzir empresas em diferentes estágios: negócios familiares que precisam profissionalizar presença online, prestadores de serviço que buscam aparecer no Google e marcas que querem crescer com campanhas e automações."
      localTitle="Atendimento estratégico para empresas de Maricá"
      localText="A empresa que atende Itaipuaçu pode ter uma demanda diferente daquela localizada no Centro, em Inoã ou em Ponta Negra. O planejamento considera serviço, bairro, público e jornada de contato para construir uma presença digital mais útil, rastreável e preparada para conversão."
      areaServed={["Maricá", "Itaipuaçu", "Centro de Maricá", "Inoã", "Ponta Negra", "São José do Imbassaí", "Niterói", "Rio de Janeiro"]}
      serviceTypes={["Agência de marketing em Maricá", "Marketing digital em Maricá", "SEO local em Maricá", "Criação de sites em Maricá", "Tráfego pago", "Automação com IA"]}
      reasons={["SEO local para Itaipuaçu, Inoã, Centro e Ponta Negra", "Site profissional para empresas em fase de expansão", "Campanhas com foco em contato e orçamento", "Atendimento integrado a WhatsApp e formulários", "Automação para organizar demanda crescente", "Estratégia regional sem copiar páginas de outras cidades"]}
      services={[
        { icon: Target, title: 'Estratégia para cidade em expansão urbana', description: 'Planejamento para negócios que precisam se posicionar diante de novos moradores, comércio de bairro e demanda crescente em Itaipuaçu, Inoã e Centro.' },
        { icon: Globe, title: 'Sites para serviços residenciais e comércio local', description: 'Páginas que explicam oferta, área atendida, horários e contato para empresas de alimentação, saúde, educação, turismo e conveniência em Maricá.' },
        { icon: Search, title: 'SEO local para Itaipuaçu, Inoã e Ponta Negra', description: 'Conteúdo voltado a buscas por proximidade, serviço e bairro, ajudando o cliente a encontrar opções confiáveis perto de casa.' },
        { icon: TrendingUp, title: 'Mídia paga para captar procura regional', description: 'Campanhas com foco em moradores e visitantes que buscam orçamento, reserva, atendimento ou solução rápida dentro do município.' },
        { icon: Cpu, title: 'Automação para negócios com demanda crescente', description: 'Fluxos para organizar mensagens, separar interessados por região e evitar perda de contatos em períodos de maior procura.' }
      ]}
      faqs={[
        { question: 'Uma empresa de Itaipuaçu deve comunicar que atende outras regiões de Maricá?', answer: 'Quando o atendimento realmente alcança outros bairros, sim. Isso ajuda o cliente a entender deslocamento, disponibilidade e cobertura. O cuidado é não criar promessa ampla demais se a operação funciona melhor em uma área específica.' },
        { question: 'Como negócios de Inoã e São José do Imbassaí podem aparecer melhor no Google?', answer: 'A base é ter páginas claras, informações consistentes, conteúdo por serviço e sinais locais coerentes. Para esses bairros, a busca costuma envolver proximidade, confiança e rapidez de contato.' },
        { question: 'Maricá precisa de uma abordagem diferente de Niterói ou Rio?', answer: 'Precisa. A cidade tem expansão residencial, comércio em crescimento e bairros com jornadas distintas. Usar o mesmo texto de uma capital ou de uma cidade vizinha tende a deixar a mensagem fraca para o cliente local.' },
        { question: 'Quais serviços digitais são mais úteis para negócios de bairro em Maricá?', answer: 'Normalmente entram site profissional, SEO local, campanhas de captação, integração com WhatsApp e automações leves. A prioridade depende se o negócio vende por agenda, orçamento, reserva ou visita presencial.' },
        { question: 'A Cout Solutions pode ajudar empresas ligadas a turismo e alimentação em Ponta Negra?', answer: 'Sim. Para esse perfil, a estratégia costuma trabalhar localização, fotos e informações claras no site, páginas para busca local e campanhas em períodos de maior movimento.' }
      ]}
    />
  );
}
