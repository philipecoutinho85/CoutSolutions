import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Article() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Article Header */}
      <section className="mx-auto w-full max-w-4xl px-6 pt-16 md:px-10 lg:pt-24">
        <Link to="/insights" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-[#e63946]">
          <ArrowLeft className="h-4 w-4" /> Voltar para Insights
        </Link>
        
        <div className="mb-6 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider text-slate-500">
          <span className="rounded-full bg-[#e63946]/10 px-3 py-1 text-[#e63946]">Engenharia</span>
          <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> 18 Set 2023</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 7 min de leitura</span>
        </div>

        <h1 className="mb-8 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
          Escalando a Infraestrutura Digital para a Web Moderna
        </h1>

        <div className="mb-12 flex items-center justify-between border-y border-slate-100 py-6">
          <div className="flex items-center gap-4">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2JZM_xR2LvcUfAacGfC2hMg4ltsEn6FRGnFeMNnf43zISm7wGblcGzP0nxdA9lPBDL9v-JC4kXCh5n87MMRiFeR8ftyYvNVDRp9sJHISP28TDYp1VGXKdYqp2pyebVjPJt7LgK-U9fYgR4PGuIklBtWXIZ3_0ZTyL3yVDLPU-jxD0NHwALH0zFnN87RQj71GbmrNq-uMFMm1_9ntZskk9-yl_XvJ1dcbY-JyPUTusuIE9Ik9P3j-o4RM0djvBBidanRjGAmF5o_o"
              alt="Author"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-bold text-slate-900">David Chen</p>
              <p className="text-xs text-slate-500">Arquiteto Chefe de Nuvem</p>
            </div>
          </div>
          <button aria-label="Compartilhar" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-600 transition-colors hover:bg-[#e63946] hover:text-white">
            <Share2 className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Hero Image */}
      <section className="mx-auto w-full max-w-5xl px-6 md:px-10">
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-slate-100">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsVhC1Q7UvjEZPpnzzxmRQ27jVxVYRH3_VR9DCyCblWEWYE_dGFYPugeNx8IEPPsGWRIWjU_aKiDP1MrnM1XervkYhHhRbI0yLUr6mQHlAoRpt1WPDTqicvTYCvS8jik-D3gwNF52nrTaG7KF1rEo-h47sAh1PObUHav234exKfHYOf5PArs6AaIGiElcyd00hfWKs8hHOwmodoeZYz2PwUVKikkQolugJUzzTVdWXWxWDff0AsxxnP0CdFsWnkM_WhNUjIFM5bAY"
            alt="Server infrastructure"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="mx-auto w-full max-w-3xl px-6 py-16 md:px-10 lg:py-20">
        <div className="prose prose-lg prose-slate max-w-none">
          <p className="lead text-xl font-medium text-slate-600">
            À medida que os produtos digitais crescem, a infraestrutura subjacente deve evoluir para lidar com o aumento de tráfego, volume de dados e complexidade. Neste artigo, exploramos estratégias-chave para escalar aplicações web modernas de forma eficaz.
          </p>

          <h2 className="mt-12 text-2xl font-bold text-slate-900">O Dilema: Monolito vs. Microsserviços</h2>
          <p className="mt-4 text-slate-600">
            Muitas startups de sucesso começam com uma arquitetura monolítica — é mais fácil de desenvolver, testar e implantar inicialmente. No entanto, à medida que a equipe de engenharia e o conjunto de recursos crescem, o monolito frequentemente se torna um gargalo. A transição para microsserviços pode melhorar a agilidade e a tolerância a falhas, mas introduz novas complexidades na orquestração e consistência de dados.
          </p>

          <h3 className="mt-8 text-xl font-bold text-slate-900">Quando fazer a mudança?</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600">
            <li>Quando diferentes partes da aplicação têm requisitos de escalabilidade muito diferentes.</li>
            <li>Quando a base de código se torna muito grande para um único desenvolvedor entender completamente.</li>
            <li>Quando os tempos de implantação se tornam proibitivamente longos.</li>
          </ul>

          <div className="my-10 border-l-4 border-[#e63946] bg-slate-50 p-6 italic text-slate-700">
            "A otimização prematura é a raiz de todos os males. Não construa um sistema distribuído até que seu monolito esteja realmente falhando em escalar."
          </div>

          <h2 className="mt-12 text-2xl font-bold text-slate-900">Adotando a Arquitetura Serverless</h2>
          <p className="mt-4 text-slate-600">
            A computação serverless permite que os desenvolvedores construam e executem aplicações sem pensar em servidores. Ao abstrair o gerenciamento da infraestrutura, as equipes podem se concentrar puramente na lógica de negócios. Essa abordagem frequentemente leva a custos operacionais reduzidos e escalabilidade automática e contínua.
          </p>

          <h2 className="mt-12 text-2xl font-bold text-slate-900">Estratégias de Escalabilidade de Banco de Dados</h2>
          <p className="mt-4 text-slate-600">
            Servidores de aplicação sem estado (stateless) são relativamente fáceis de escalar horizontalmente. O banco de dados, no entanto, geralmente é o componente mais difícil de escalar. Estratégias comuns incluem:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600">
            <li><strong>Réplicas de Leitura:</strong> Descarregar consultas de leitura para instâncias de banco de dados secundárias.</li>
            <li><strong>Caching:</strong> Utilizar armazenamentos de dados em memória como Redis ou Memcached para reduzir a carga no banco de dados.</li>
            <li><strong>Sharding:</strong> Particionar dados em várias instâncias de banco de dados com base em uma chave de shard.</li>
          </ul>
        </div>

        {/* Tags */}
        <div className="mt-16 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-8">
          <span className="flex items-center gap-2 text-sm font-bold text-slate-900"><Tag className="h-4 w-4" /> Tags:</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer">Nuvem</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer">Arquitetura</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer">Escalabilidade</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer">DevOps</span>
        </div>
      </section>

      {/* Next Article */}
      <section className="bg-slate-50 px-6 py-16 md:px-10 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <h3 className="mb-8 text-2xl font-bold text-slate-900">Continue Lendo</h3>
          <Link to="/article/next" className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-xl md:flex-row">
            <div className="aspect-video w-full overflow-hidden md:w-1/2 md:aspect-auto">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs3nja3nfnBs8XNNgnhnStFMGDobwAPv8QF61kwY4-r-pbIfSKrpotPv9zBHEIjup0ZLK81e1Yc3GWoMkGA9L9GO14IWHSdC_4_Uu_sTBL_o7xHRx22xyKc7PhT0RNWitUxY5V7nCD7xIep_kCiS8ek71FUplRQJ75zIj0ZMAKFTCPiQgHDHR-Xeci-ZXP7x_MMQ7BNOT3cWn3PJuheVCo44pGwUOxPjc7E7mwsCq2enylIfzmmIZwMtWz4JNGoMfSPRrx_vOYVMY"
                alt="Next article"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:w-1/2 lg:p-12">
              <span className="mb-4 text-xs font-bold uppercase tracking-wider text-[#e63946]">Próximo Artigo</span>
              <h4 className="mb-4 text-2xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#e63946]">
                O Futuro do Design de UI: Além da Tela
              </h4>
              <p className="mb-8 text-base text-slate-600">
                Explorando a computação espacial, interfaces de voz e como os designers devem se adaptar a um futuro multimodal.
              </p>
              <div className="mt-auto flex items-center font-bold text-[#e63946]">
                Ler artigo <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
