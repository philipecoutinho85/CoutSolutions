import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Cloud, Database, ShieldCheck } from 'lucide-react';

const items = [
  'Diagnóstico da infraestrutura digital atual da empresa',
  'Planejamento de arquitetura em nuvem conforme o estágio do negócio',
  'Integração entre site, sistemas, formulários, banco de dados e automações',
  'Organização de ambientes para aplicações, landing pages e sistemas internos',
  'Apoio técnico para escalabilidade, segurança e manutenção operacional',
  'Estruturação de soluções digitais sob medida com foco em estabilidade'
];

export default function CloudService() {
  useEffect(() => {
    const title = 'Soluções em Nuvem para Empresas | Cout Solutions';
    const description = 'Soluções em nuvem para empresas que precisam estruturar sistemas, integrações, banco de dados, automações e infraestrutura digital com segurança.';
    const canonicalUrl = 'https://www.coutsolutions.com.br/servicos/solucoes-em-nuvem';
    document.title = title;

    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
      return tag;
    };

    const setLinkTag = (rel: string, href: string) => {
      let tag = document.querySelector(`link[rel="${rel}"]`);
      if (!tag) {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        document.head.appendChild(tag);
      }
      tag.setAttribute('href', href);
      return tag;
    };

    const tags = [
      setMetaTag('description', description),
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
      setMetaTag('og:type', 'website', true),
      setMetaTag('og:title', title, true),
      setMetaTag('og:description', description, true),
      setMetaTag('og:url', canonicalUrl, true),
      setMetaTag('og:site_name', 'Cout Solutions', true),
      setMetaTag('twitter:card', 'summary_large_image'),
      setMetaTag('twitter:title', title),
      setMetaTag('twitter:description', description)
    ];
    const canonical = setLinkTag('canonical', canonicalUrl);

    return () => {
      tags.forEach((tag) => tag?.remove());
      canonical?.remove();
    };
  }, []);

  return (
    <div className="flex flex-col w-full">
      <section className="relative flex flex-col justify-center px-6 py-20 lg:px-20 lg:py-32 min-h-[75vh] overflow-hidden bg-slate-50 dark:bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(253,54,97,0.08),transparent_50%)]"></div>
        <div className="mx-auto max-w-[1050px] text-center relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fd3661]/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#fd3661] mb-6">
            <Cloud className="h-4 w-4" />
            Infraestrutura digital
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white mb-6">
            Soluções em nuvem para empresas que precisam de estrutura digital segura e escalável
          </h1>
          <p className="mx-auto max-w-3xl text-lg font-normal leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400 mb-10">
            Planejamos e organizamos infraestrutura, integrações, sistemas e ambientes digitais para empresas que precisam operar com mais estabilidade e inteligência.
          </p>
          <a href="/#contact" className="inline-flex h-14 min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600">
            Solicitar diagnóstico em nuvem
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <Cloud className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Ambientes digitais</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Organizamos ambientes para sites, sistemas, aplicações, integrações e projetos digitais em crescimento.</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <Database className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Dados e integrações</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Conectamos ferramentas, formulários, bancos de dados e fluxos para reduzir retrabalho operacional.</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <ShieldCheck className="mb-5 h-10 w-10 text-[#fd3661]" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Segurança e manutenção</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">A estrutura precisa ser pensada para estabilidade, evolução e menor risco técnico no dia a dia.</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-950/50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white mb-6">O que está incluído</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((item) => (
              <div key={item} className="flex items-start rounded-xl bg-white p-5 shadow-sm dark:bg-slate-900">
                <CheckCircle2 className="mr-4 mt-1 h-6 w-6 flex-shrink-0 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
