import SEOHead from '../components/SEOHead';
import { ArrowRight, CheckCircle2, Search, MapPin, BarChart3 } from 'lucide-react';

const SeoService = () => {
  const canonical = 'https://www.coutsolutions.com.br/servicos/seo';

  return (
    <>
      <SEOHead
        title="SEO em Niterói | Posicionamento Orgânico no Google — Cout Solutions"
        description="Serviço de SEO local e técnico em Niterói para empresas que querem aparecer no Google com estratégia, conteúdo, performance e otimização contínua."
        canonical={canonical}
      />
      <main className="min-h-screen bg-white text-slate-950">
        <section className="px-6 py-24 md:py-32 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
          <div className="mx-auto max-w-6xl">
            <p className="mb-5 inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80">
              SEO local e técnico em Niterói
            </p>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
              SEO em Niterói para empresas que querem aparecer no Google
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 md:text-xl">
              A Cout Solutions estrutura páginas, conteúdo, arquitetura técnica e sinais locais para transformar seu site em um canal real de aquisição orgânica.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="/#contato" className="inline-flex items-center justify-center rounded-full bg-[#ff5657] px-7 py-4 font-semibold text-white transition hover:opacity-90">
                Solicitar diagnóstico SEO
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="/agencia-de-marketing-em-niteroi" className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition hover:bg-white/10">
                Ver atuação em Niterói
              </a>
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <Search className="mb-5 h-10 w-10 text-[#ff5657]" />
              <h2 className="text-2xl font-bold">Auditoria técnica</h2>
              <p className="mt-4 leading-7 text-slate-600">
                Revisamos indexação, canonical, sitemap, robots, headings, performance, estrutura de URLs e problemas que impedem o Google de entender o site.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <MapPin className="mb-5 h-10 w-10 text-[#ff5657]" />
              <h2 className="text-2xl font-bold">SEO local</h2>
              <p className="mt-4 leading-7 text-slate-600">
                Criamos páginas e conteúdos para buscas regionais em Niterói, São Gonçalo, Maricá e Rio de Janeiro, sem duplicação artificial.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <BarChart3 className="mb-5 h-10 w-10 text-[#ff5657]" />
              <h2 className="text-2xl font-bold">Conteúdo com intenção</h2>
              <p className="mt-4 leading-7 text-slate-600">
                Organizamos clusters de conteúdo para conectar artigos, serviços, páginas locais e CTAs de diagnóstico ou orçamento.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold md:text-5xl">O que está incluído no trabalho de SEO</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                O objetivo é fazer sua empresa ser encontrada por quem já está buscando uma solução. Para isso, SEO precisa unir técnica, conteúdo e conversão.
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {[
                'Pesquisa de palavras-chave por serviço, cidade e intenção de busca',
                'Correção de titles, descriptions, H1, H2 e links internos',
                'Arquitetura de páginas comerciais e páginas locais',
                'Otimização de sitemap, robots, canonical e dados estruturados',
                'Planejamento de blog com clusters de conteúdo',
                'Monitoramento por Google Search Console e evolução de consultas'
              ].map((item) => (
                <div key={item} className="flex items-start rounded-2xl bg-white p-5 shadow-sm">
                  <CheckCircle2 className="mr-4 mt-1 h-6 w-6 flex-shrink-0 text-[#ff5657]" />
                  <p className="font-medium leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl rounded-[2rem] bg-slate-950 p-10 text-white md:p-14">
            <h2 className="text-3xl font-bold md:text-4xl">Quer saber se seu site está pronto para ranquear?</h2>
            <p className="mt-5 text-lg leading-8 text-white/75">
              Solicite um diagnóstico e veja quais correções técnicas, páginas e conteúdos podem melhorar sua presença orgânica.
            </p>
            <a href="/#contato" className="mt-8 inline-flex items-center rounded-full bg-[#ff5657] px-7 py-4 font-semibold text-white transition hover:opacity-90">
              Falar com a Cout Solutions
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </section>
      </main>
    </>
  );
};

export default SeoService;
