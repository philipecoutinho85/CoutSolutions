import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function MarketingReferenciaArticle() {
  useEffect(() => {
    const title = 'Marketing de Referência: como planejar sua estratégia | Cout Solutions';
    const description = 'Entenda como estruturar marketing de referência para gerar indicações qualificadas, fortalecer reputação e criar crescimento com confiança.';
    const canonicalUrl = 'https://www.coutsolutions.com.br/insights/marketing-de-referencia-saiba-como-planejar-a-sua-estrategia';
    document.title = title;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
      return tag;
    };

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const tags = [
      setMeta('description', description),
      setMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMeta('og:type', 'article', true),
      setMeta('og:title', title, true),
      setMeta('og:description', description, true),
      setMeta('og:url', canonicalUrl, true),
      setMeta('og:site_name', 'Cout Solutions', true),
      setMeta('twitter:card', 'summary_large_image'),
      setMeta('twitter:title', title),
      setMeta('twitter:description', description)
    ];

    const schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.id = 'schema-marketing-referencia';
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      mainEntityOfPage: canonicalUrl,
      author: { '@type': 'Organization', name: 'Cout Solutions' },
      publisher: { '@type': 'Organization', name: 'Cout Solutions' }
    });
    document.head.appendChild(schema);

    return () => {
      tags.forEach((tag) => tag.remove());
      canonical?.remove();
      schema.remove();
    };
  }, []);

  return (
    <article className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
      <Link to="/insights" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#fd3661]">
        Voltar para insights
      </Link>
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Marketing estratégico</p>
      <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">
        Marketing de referência: como planejar uma estratégia que gera indicações qualificadas
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
        Marketing de referência não é apenas pedir indicação. É construir uma experiência tão confiável que clientes, parceiros e contatos passam a recomendar sua empresa com segurança.
      </p>

      <div className="prose prose-slate mt-12 max-w-none dark:prose-invert">
        <h2>O que é marketing de referência</h2>
        <p>Marketing de referência é a estratégia de gerar novas oportunidades por meio de recomendações, indicações e prova social. Ele funciona porque reduz o risco percebido pelo cliente: quando alguém de confiança recomenda uma empresa, a barreira inicial de credibilidade diminui.</p>

        <h2>Por que essa estratégia importa para empresas locais</h2>
        <p>Empresas locais dependem muito de reputação. Em mercados como Niterói, São Gonçalo, Maricá e Rio de Janeiro, a decisão de compra costuma envolver confiança, proximidade e validação social. Uma recomendação bem estruturada pode valer mais do que um anúncio frio.</p>

        <h2>Como planejar uma estratégia de referência</h2>
        <p>O primeiro passo é mapear quem pode indicar sua empresa: clientes satisfeitos, parceiros, fornecedores, profissionais complementares e contatos estratégicos. Depois, é necessário criar uma jornada simples para que a indicação aconteça sem esforço.</p>

        <ul>
          <li>Defina quem são os melhores indicadores.</li>
          <li>Crie uma mensagem clara sobre o que sua empresa resolve.</li>
          <li>Facilite o envio da indicação por WhatsApp, formulário ou landing page.</li>
          <li>Acompanhe a origem de cada oportunidade.</li>
          <li>Mantenha relacionamento com quem indica.</li>
        </ul>

        <h2>O papel do site e do SEO</h2>
        <p>Quando alguém recebe uma indicação, é comum pesquisar a empresa no Google antes de entrar em contato. Por isso, a estratégia de referência precisa estar conectada a um site profissional, páginas de serviço bem estruturadas e presença orgânica consistente.</p>

        <h2>Como a Cout Solutions pode ajudar</h2>
        <p>A Cout Solutions estrutura presença digital, páginas comerciais, SEO, tráfego pago e automações para que indicações virem oportunidades reais e mensuráveis.</p>
      </div>

      <section className="mt-14 rounded-3xl bg-slate-900 p-8 text-white">
        <h2 className="text-2xl font-black">Quer transformar indicações em oportunidades reais?</h2>
        <p className="mt-4 text-slate-300">Estruture sua presença digital para que cada indicação encontre uma empresa clara, profissional e confiável.</p>
        <Link to="/servicos/seo" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#fd3661] px-6 py-3 font-bold text-white">
          Ver estratégia de SEO <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </article>
  );
}
