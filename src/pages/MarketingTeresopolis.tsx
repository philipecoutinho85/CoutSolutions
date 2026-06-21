import CityMarketingPage from '../components/CityMarketingPage';
import { Target, Globe, Search, TrendingUp, Cpu } from 'lucide-react';

export default function MarketingTeresopolis() {
  return (
    <CityMarketingPage
      cityName="Teresópolis"
      routePath="/agencia-de-marketing-em-teresopolis"
      metaTitle="Agência de Marketing em Teresópolis | Cout Solutions"
      metaDescription="Agência de marketing em Teresópolis para empresas que precisam de site profissional, SEO local, tráfego pago, automações e inteligência artificial."
      badge="Atendimento Estratégico em Teresópolis"
      heroTitle={'Agência de Marketing em Teresópolis para empresas que querem ganhar <span class="text-[#fd3661]">autoridade digital</span>'}
      heroDescription="A Cout Solutions ajuda negócios de Teresópolis a melhorar presença no Google, criar sites profissionais, organizar campanhas e usar automações para atender melhor e vender com mais clareza."
      heroNote="Estratégia para empresas da Várzea, Alto, Agriões, Ermitage, Comary e região serrana."
      contextTitle="Por que contar com uma agência de marketing em Teresópolis"
      contextText="Teresópolis reúne comércio local, educação, gastronomia, turismo, serviços profissionais e negócios ligados ao perfil serrano da cidade. A Várzea concentra fluxo comercial, o Alto conversa com turismo e serviços, Agriões tem forte presença residencial e profissional, enquanto regiões como Comary e Ermitage reforçam a busca por atendimento mais próximo. A presença digital precisa orientar tanto moradores quanto visitantes que pesquisam antes de decidir."
      servicesIntro="Para empresas de Teresópolis, estruturamos marketing digital com foco em visibilidade regional, páginas bem organizadas, SEO local, campanhas mensuráveis e automações simples para melhorar atendimento e rotina comercial."
      differentiationTitle="Marketing para uma cidade de serviços, turismo e relação local"
      differentiationText="Uma empresa na Várzea, no Alto ou em Agriões pode depender tanto de moradores quanto de visitantes de fim de semana. A Cout Solutions separa essas intenções e organiza páginas, mensagens e campanhas para cada jornada: serviço recorrente, experiência local, busca por proximidade ou comparação de fornecedores antes do contato."
      authorityTitle="Atuação no mercado desde 2015"
      authorityText="A experiência em marketing, tecnologia e projetos digitais permite criar estruturas mais sólidas, sem depender de ações isoladas. Em Teresópolis, isso ajuda empresas a transformar reputação local em presença digital mais clara e encontrável."
      localTitle="Atendimento estratégico para empresas de Teresópolis"
      localText="Criamos caminhos digitais para que restaurantes, escolas, prestadores de serviço, comércios e empresas locais sejam encontrados com mais facilidade. O trabalho considera bairro, intenção de busca, clareza da oferta, site mobile e velocidade de resposta ao cliente."
      areaServed={["Teresópolis", "Várzea", "Alto", "Agriões", "Ermitage", "Comary", "Região Serrana do RJ"]}
      serviceTypes={["Agência de marketing em Teresópolis", "Marketing digital em Teresópolis", "SEO local em Teresópolis", "Criação de sites em Teresópolis", "Tráfego pago", "Automação com IA"]}
      reasons={["SEO local para Várzea, Alto, Agriões, Ermitage e Comary", "Sites profissionais para gerar confiança em serviços e turismo", "Campanhas adaptadas a moradores e visitantes", "Automação para atendimento e qualificação de contatos", "Estratégia conectada ao contexto serrano", "Conteúdo local com intenção comercial clara"]}
      services={[
        { icon: Target, title: 'Estratégia para serviços, turismo e rotina local', description: 'Planejamento para empresas que atendem moradores da Várzea e Agriões, visitantes do Alto e demandas de regiões como Comary e Ermitage.' },
        { icon: Globe, title: 'Sites para negócios de confiança e proximidade', description: 'Estruturas digitais que explicam serviços, localização, diferenciais e formas de contato para escolas, restaurantes, prestadores e comércios de Teresópolis.' },
        { icon: Search, title: 'SEO local para Várzea, Alto e Agriões', description: 'Conteúdo preparado para separar buscas de moradores, visitantes e clientes que comparam fornecedores antes de pedir orçamento ou atendimento.' },
        { icon: TrendingUp, title: 'Campanhas para demanda de fim de semana e recorrência', description: 'Tráfego pago ajustado a serviços locais, gastronomia, turismo e empresas que precisam equilibrar procura pontual e relacionamento constante.' },
        { icon: Cpu, title: 'Automação para resposta rápida em serviços locais', description: 'Fluxos para organizar contatos de WhatsApp, formulários e campanhas, ajudando a empresa a responder melhor quando a procura aumenta.' }
      ]}
      faqs={[
        { question: 'Uma empresa na Várzea comunica do mesmo jeito que uma no Alto?', answer: 'Não. A Várzea tende a concentrar fluxo comercial cotidiano, enquanto o Alto pode dialogar mais com turismo, gastronomia e serviços ligados à experiência local. A estratégia precisa respeitar essa diferença de intenção.' },
        { question: 'Como o marketing pode ajudar restaurantes e serviços de Teresópolis?', answer: 'O trabalho pode organizar presença no Google, páginas com cardápio ou oferta clara, campanhas para períodos de maior movimento e canais de contato simples para reserva, orçamento ou atendimento.' },
        { question: 'Agriões, Comary e Ermitage devem aparecer no conteúdo do site?', answer: 'Devem aparecer quando fazem parte da área real de atendimento ou da localização do negócio. Isso ajuda o usuário a entender proximidade e evita uma página genérica demais para toda a cidade.' },
        { question: 'Quais frentes digitais costumam ser avaliadas em Teresópolis?', answer: 'A análise costuma envolver site mobile, SEO local, conteúdo por serviço, campanhas mensuráveis e automações para atendimento. O peso de cada frente muda conforme o negócio depende de moradores, visitantes ou clientes recorrentes.' },
        { question: 'A Cout Solutions também trabalha com IA para empresas da Região Serrana?', answer: 'Sim. A inteligência artificial pode apoiar respostas iniciais, organização de leads, classificação de contatos e produção de conteúdo, sempre conectada à realidade operacional do negócio.' }
      ]}
    />
  );
}
