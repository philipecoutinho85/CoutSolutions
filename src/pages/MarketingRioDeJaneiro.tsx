import CityMarketingPage from '../components/CityMarketingPage';
import { Target, Globe, Search, TrendingUp, Cpu } from 'lucide-react';

export default function MarketingRioDeJaneiro() {
  return (
    <CityMarketingPage
      cityName="Rio de Janeiro"
      routePath="/agencia-de-marketing-no-rio-de-janeiro"
      metaTitle="Agência de Marketing no Rio de Janeiro | Cout Solutions"
      metaDescription="Agência de marketing no Rio de Janeiro com estratégia digital, criação de sites, SEO, tráfego pago, automações e inteligência artificial para empresas."
      badge="Atendimento Estratégico no Rio de Janeiro"
      heroTitle={'Agência de Marketing no Rio de Janeiro para empresas que competem em um mercado <span class="text-[#fd3661]">altamente disputado</span>'}
      heroDescription="A Cout Solutions estrutura presença digital, sites, SEO, tráfego pago e automações para empresas do Rio que precisam aparecer com clareza, gerar confiança e transformar atenção em oportunidades comerciais."
      heroNote="Estratégia para empresas da Zona Sul, Centro, Barra da Tijuca, Tijuca, Jacarepaguá e demais regiões do Rio de Janeiro."
      contextTitle="Por que contar com uma agência de marketing no Rio de Janeiro"
      contextText="O Rio de Janeiro não é um mercado único. A Zona Sul concentra serviços premium, turismo e marcas de experiência; o Centro reúne empresas, escritórios e serviços B2B; Barra da Tijuca e Recreio têm forte expansão comercial; Tijuca e Jacarepaguá misturam comércio local, educação e serviços recorrentes. Uma página genérica para toda a cidade tende a perder precisão. O marketing precisa segmentar bairro, intenção de busca, ticket e etapa da decisão."
      servicesIntro="Para empresas do Rio de Janeiro, criamos estruturas que conectam site, SEO, conteúdo, tráfego pago e automações. O objetivo é separar visibilidade de vaidade e construir canais capazes de gerar contatos qualificados."
      differentiationTitle="Marketing para competir por bairro, intenção e autoridade"
      differentiationText="No Rio, a concorrência muda muito entre Barra, Centro, Zona Sul, Tijuca e Jacarepaguá. Por isso, a Cout Solutions organiza a estratégia por serviço, região e jornada: páginas específicas, mensagens claras, campanhas rastreáveis e automações para não desperdiçar demanda. A meta é transformar atenção em confiança e contato comercial."
      authorityTitle="Atuação no mercado desde 2015"
      authorityText="A experiência em marketing, tecnologia e performance ajuda a conduzir projetos com mais foco. Em um mercado competitivo como o Rio, isso significa priorizar canais, corrigir desperdícios, melhorar páginas de destino e usar dados para evoluir a estratégia."
      localTitle="Atendimento estratégico para empresas do Rio de Janeiro"
      localText="A estratégia pode envolver páginas específicas por serviço, conteúdo de apoio, campanhas por região, melhoria de conversão e automações de atendimento. O plano muda conforme o tipo de negócio: educação, serviços profissionais, varejo, tecnologia, turismo, gastronomia ou empresas B2B."
      areaServed={["Rio de Janeiro", "Zona Sul", "Centro", "Barra da Tijuca", "Tijuca", "Jacarepaguá", "Recreio", "Niterói"]}
      serviceTypes={["Agência de marketing no Rio de Janeiro", "Marketing digital no Rio de Janeiro", "SEO no Rio de Janeiro", "Criação de sites no Rio de Janeiro", "Tráfego pago", "Automação com IA"]}
      reasons={["Segmentação por Zona Sul, Centro, Barra, Tijuca e Jacarepaguá", "Sites preparados para mercados com alta concorrência", "SEO e tráfego trabalhando por intenção de busca", "Campanhas com leitura comercial e regional", "Automação para atendimento e qualificação", "Estratégia para B2B, serviços, varejo, turismo e tecnologia"]}
      services={[
        { icon: Target, title: 'Segmentação para mercados cariocas distintos', description: 'Planejamento que separa linguagem, oferta e prioridade para Zona Sul, Centro, Barra, Tijuca, Jacarepaguá e Recreio, sem tratar o Rio como uma busca única.' },
        { icon: Globe, title: 'Landing pages para concorrência alta', description: 'Páginas comerciais para serviços profissionais, educação, varejo, turismo, gastronomia e B2B que precisam explicar valor rapidamente.' },
        { icon: Search, title: 'SEO por intenção, bairro e categoria', description: 'Estrutura de conteúdo para buscas com alto volume e alta disputa, combinando localização, especialidade e etapa de decisão do usuário.' },
        { icon: TrendingUp, title: 'Performance para tráfego caro e competitivo', description: 'Campanhas com controle de desperdício, leitura de conversão e separação de públicos por região, serviço e ticket esperado.' },
        { icon: Cpu, title: 'Automação para qualificação em grande volume', description: 'Fluxos para filtrar contatos, organizar leads e apoiar equipes comerciais quando a demanda vem de múltiplas regiões da cidade.' }
      ]}
      faqs={[
        { question: 'Por que uma estratégia única para todo o Rio pode ser fraca?', answer: 'Porque a intenção de quem pesquisa na Zona Sul, no Centro ou na Barra pode ser completamente diferente. Uma empresa B2B no Centro não precisa da mesma abordagem de um serviço premium na Zona Sul ou de um negócio em expansão na Barra.' },
        { question: 'Como o SEO deve trabalhar bairros como Tijuca e Jacarepaguá?', answer: 'O conteúdo precisa unir localização, categoria do serviço e clareza de oferta. Em bairros grandes, o usuário compara opções por proximidade, confiança, preço percebido e facilidade de contato.' },
        { question: 'Tráfego pago no Rio exige mais cuidado com verba?', answer: 'Sim. A disputa tende a ser maior, então campanhas sem página adequada, rastreamento e segmentação regional podem desperdiçar investimento. O ideal é ligar anúncio, página e canal de atendimento em uma jornada mensurável.' },
        { question: 'Quais serviços a Cout Solutions costuma estruturar para empresas cariocas?', answer: 'No Rio, geralmente trabalhamos com diagnóstico de posicionamento, páginas de conversão, SEO, mídia paga, melhoria de atendimento e automações. O pacote final depende do mercado, da região e da maturidade digital da empresa.' },
        { question: 'Empresas B2B do Centro precisam de conteúdo local?', answer: 'Muitas vezes precisam, mas de um jeito diferente do varejo. O conteúdo pode reforçar autoridade, especialidade, localização estratégica e facilidade de reunião ou atendimento para clientes corporativos.' }
      ]}
    />
  );
}
