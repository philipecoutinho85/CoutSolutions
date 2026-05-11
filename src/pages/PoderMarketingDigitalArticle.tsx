import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PoderMarketingDigitalArticle() {
  useEffect(() => {
    const title = 'O Poder do Marketing Digital para Empresas | Cout Solutions';
    const description = 'Entenda como o marketing digital ajuda empresas a atrair clientes, fortalecer autoridade, vender melhor e transformar presença online em crescimento.';
    const canonicalUrl = 'https://www.coutsolutions.com.br/insights/o-poder-do-marketing-digital';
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
    schema.id = 'schema-poder-marketing-digital';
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
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Marketing digital</p>
      <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">
        O poder do marketing digital para empresas que querem crescer com estratégia
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
        Marketing digital não é apenas publicar nas redes sociais. É construir uma estrutura para atrair, educar, converter e acompanhar clientes com mais clareza e previsibilidade.
      </p>

      <div className="prose prose-slate mt-12 max-w-none dark:prose-invert">
        <h2>Por que o marketing digital é indispensável</h2>
        <p>Hoje, antes de contratar uma empresa, o cliente pesquisa no Google, avalia o site, compara presença digital, observa redes sociais e procura sinais de confiança. Uma empresa sem presença estruturada perde oportunidades mesmo quando entrega um bom serviço.</p>

        <h2>Marketing digital começa com posicionamento</h2>
        <p>Antes de anúncios ou ferramentas, a empresa precisa responder com clareza: o que vende, para quem vende, por que é confiável e qual problema resolve. Sem essa base, campanhas tendem a gerar cliques, mas não necessariamente oportunidades comerciais.</p>

        <h2>Os pilares de uma presença digital forte</h2>
        <ul>
          <li>Site profissional com mensagem clara.</li>
          <li>SEO para ser encontrado nas buscas certas.</li>
          <li>Conteúdo para educar e construir autoridade.</li>
          <li>Tráfego pago para acelerar aquisição.</li>
          <li>Automação para organizar atendimento e leads.</li>
          <li>Medição de dados para tomar decisões melhores.</li>
        </ul>

        <h2>Tráfego pago não resolve tudo sozinho</h2>
        <p>Anunciar pode acelerar resultados, mas não corrige uma oferta confusa, uma página fraca ou um atendimento desorganizado. O tráfego pago funciona melhor quando a empresa tem landing page, copy, mensuração e processo comercial.</p>

        <h2>SEO constrói valor no médio prazo</h2>
        <p>Enquanto o tráfego pago compra atenção, o SEO constrói presença orgânica. Páginas bem estruturadas podem gerar visitas qualificadas continuamente, reduzir dependência de mídia e fortalecer autoridade no Google.</p>

        <h2>Como a Cout Solutions atua</h2>
        <p>A Cout Solutions integra marketing, tecnologia e inteligência artificial para criar uma presença digital com função comercial real. Isso envolve site, SEO, campanhas, conteúdo, automação e leitura de dados.</p>
      </div>

      <section className="mt-14 rounded-3xl bg-slate-900 p-8 text-white">
        <h2 className="text-2xl font-black">Quer transformar presença digital em oportunidades?</h2>
        <p className="mt-4 text-slate-300">Comece estruturando as páginas, campanhas e canais que conectam sua empresa a clientes reais.</p>
        <Link to="/servicos/trafego-pago" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#fd3661] px-6 py-3 font-bold text-white">
          Ver tráfego pago <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </article>
  );
}
