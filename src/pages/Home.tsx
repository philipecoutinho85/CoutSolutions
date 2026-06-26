import { ArrowRight, Rocket, TrendingUp, Calendar, CheckCircle, Users, BarChart3, PieChart, Activity, Globe, Zap, Search, MessageCircle, MousePointerClick } from 'lucide-react';
import { Link } from 'react-router-dom';
import About from './About';
import Services from './Services';
import Portfolio from './Portfolio';
import AnimatedCounter from '../components/AnimatedCounter';
import ServiceHighlights from '../components/ServiceHighlights';
import { motion } from 'motion/react';

const localSeoLinks = [
  {
    label: 'Agência de marketing digital em Niterói e RJ',
    path: '/agencia-de-marketing-em-niteroi'
  },
  {
    label: 'Criação de sites institucionais e landing pages',
    path: '/servicos/criacao-de-sites'
  },
  {
    label: 'SEO em Niterói para empresas prestadoras de serviço',
    path: '/seo-em-niteroi'
  },
  {
    label: 'Tráfego pago em Niterói com Google Ads e Meta Ads',
    path: '/trafego-pago-em-niteroi'
  }
];

export default function Home() {

  return (
    <div className="flex flex-col w-full">
      <section id="home" className="relative flex flex-col justify-center overflow-hidden px-6 py-12 lg:px-20 lg:py-20 min-h-[calc(100vh-73px)]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(253,54,97,0.10),transparent_32%),radial-gradient(circle_at_15%_85%,rgba(15,23,42,0.08),transparent_34%)] dark:bg-[radial-gradient(circle_at_85%_15%,rgba(253,54,97,0.16),transparent_32%),radial-gradient(circle_at_15%_85%,rgba(255,255,255,0.06),transparent_34%)]" />
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Column: Content */}
          <div className="flex flex-col gap-8 text-left">
            <div className="flex flex-col gap-4">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#fd3661]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-accessible dark:text-brand-accessible">
                <Rocket className="h-4 w-4" />
                Marketing Digital, Sites e IA para Empresas
              </span>
              <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                Marketing digital para transformar <span className="text-[#fd3661]">buscas no Google em clientes</span>
              </h1>
              <p className="max-w-xl text-lg font-normal leading-relaxed text-slate-500 sm:text-xl dark:text-slate-400">
                A Cout Solutions estrutura site profissional, SEO local, tráfego pago, automação e inteligência artificial para empresas que precisam ser encontradas, gerar confiança e receber contatos mais qualificados.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/#contact"
                className="group flex h-12 min-w-[210px] items-center justify-center gap-2 rounded-lg bg-brand-accessible px-6 text-base font-bold text-white transition-all hover:bg-brand-accessible-hover hover:shadow-lg hover:shadow-[#fd3661]/25"
              >
                <span>Solicitar Diagnóstico</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/agencia-de-marketing-em-niteroi"
                className="flex h-12 min-w-[190px] items-center justify-center rounded-lg border-2 border-[#fd3661] bg-transparent px-6 text-base font-bold text-brand-accessible transition-all hover:bg-[#fd3661]/5 dark:text-brand-accessible dark:hover:bg-[#fd3661]/10"
              >
                <span>Ver solução completa</span>
              </Link>
            </div>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Cout Solutions® — Marca registrada no INPI
            </p>
            <div className="grid max-w-xl grid-cols-1 gap-3 pt-2 text-sm text-slate-600 sm:grid-cols-3 dark:text-slate-400">
              <div className="rounded-xl border border-slate-200 bg-white/70 p-3 dark:border-slate-800 dark:bg-slate-900/70">
                <Search className="mb-2 h-4 w-4 text-[#fd3661]" />
                <strong className="block text-slate-900 dark:text-white">Aparecer</strong>
                <span>Busca local e SEO</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/70 p-3 dark:border-slate-800 dark:bg-slate-900/70">
                <MousePointerClick className="mb-2 h-4 w-4 text-[#fd3661]" />
                <strong className="block text-slate-900 dark:text-white">Convencer</strong>
                <span>Site e mensagem</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/70 p-3 dark:border-slate-800 dark:bg-slate-900/70">
                <MessageCircle className="mb-2 h-4 w-4 text-[#fd3661]" />
                <strong className="block text-slate-900 dark:text-white">Converter</strong>
                <span>Contato comercial</span>
              </div>
            </div>
          </div>

          {/* Right Column: Strategic Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex w-full items-center justify-center lg:h-full"
          >
            <motion.div 
              animate={{ 
                y: [0, -12, 0],
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative w-full max-w-[620px] overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-[#fd3661]/10 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#fd3661]/20 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative flex flex-col gap-5">
                <div className="rounded-2xl bg-slate-950 p-5 text-white shadow-xl dark:bg-slate-900">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#fd3661]">
                      <Search className="h-4 w-4" />
                      Busca com intenção
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">multilocal</span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur">
                    “marketing digital para aparecer no Google”
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { icon: Globe, title: 'Site claro', text: 'Oferta, prova e contato em poucos segundos.' },
                    { icon: BarChart3, title: 'SEO local', text: 'Conteúdo orientado por intenção de busca.' },
                    { icon: MessageCircle, title: 'Lead pronto', text: 'Caminho curto até WhatsApp ou formulário.' }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h2 className="text-sm font-black text-slate-900 dark:text-white">{item.title}</h2>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.text}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Funil digital</p>
                      <h2 className="mt-1 text-xl font-black text-slate-900 dark:text-white">Da busca ao contato</h2>
                    </div>
                    <PieChart className="h-7 w-7 text-[#fd3661]" />
                  </div>
                  <div className="flex flex-col gap-3">
                    {[
                      ['Google', 'cliente encontra a empresa'],
                      ['Página', 'entende valor e diferenciais'],
                      ['Contato', 'envia pedido de orçamento']
                    ].map(([step, description], index) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-accessible text-xs font-black text-white">{index + 1}</div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-slate-900 dark:text-white">{step}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{description}</div>
                        </div>
                        <Activity className="h-4 w-4 text-slate-300 dark:text-slate-700" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Elements */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-full bg-[#fd3661]/20 blur-2xl"
            ></motion.div>
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-8 -left-8 -z-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl"
            ></motion.div>
          </motion.div>
        </div>
      </section>

      <ServiceHighlights />

      {/* SEO Local Section */}
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-5">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-brand-accessible dark:text-brand-accessible">Presença digital com intenção de busca</span>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Marketing digital, SEO e sites profissionais para empresas que precisam ser encontradas
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Um site bonito não basta se ele não comunica com clareza, não aparece no Google e não transforma visitantes em oportunidades comerciais. Por isso, a Cout Solutions trabalha a presença digital como estrutura: posicionamento, página, conteúdo, busca orgânica, tráfego, automação e inteligência aplicada ao crescimento.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {localSeoLinks.map((item) => (
              <Link key={item.path} to={item.path} className="group rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all hover:border-[#fd3661]/60 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900">
                <CheckCircle className="mb-4 h-6 w-6 text-[#fd3661]" />
                <p className="font-semibold leading-relaxed text-slate-800 transition-colors group-hover:text-brand-accessible dark:text-slate-200 dark:group-hover:text-brand-accessible">{item.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative w-full overflow-hidden bg-slate-900 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,57,70,0.15),transparent_70%)]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-y-16 gap-x-8 md:grid-cols-3 lg:gap-x-16">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fd3661]/20 text-[#fd3661]">
                <Calendar className="h-7 w-7" />
              </div>
              <div className="flex flex-col items-center justify-center">
                <span className="text-5xl font-black tracking-tighter text-white sm:text-6xl lg:text-7xl">
                  <AnimatedCounter from={0} to={10} prefix="+" />
                </span>
                <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 sm:text-xs">
                  Anos de Expertise
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fd3661]/20 text-[#fd3661]">
                <CheckCircle className="h-7 w-7" />
              </div>
              <div className="flex flex-col items-center justify-center">
                <span className="text-5xl font-black tracking-tighter text-white sm:text-6xl lg:text-7xl">
                  <AnimatedCounter from={0} to={800} prefix="+" />
                </span>
                <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 sm:text-xs">
                  Projetos Entregues
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fd3661]/20 text-[#fd3661]">
                <Users className="h-7 w-7" />
              </div>
              <div className="flex flex-col items-center justify-center">
                <span className="text-5xl font-black tracking-tighter text-white sm:text-6xl lg:text-7xl">
                  <AnimatedCounter from={0} to={40} prefix="+ de " />
                </span>
                <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 sm:text-xs">
                  Clientes Satisfeitos
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about">
        <About />
      </section>
      <section id="services">
        <Services />
      </section>
      <section id="portfolio">
        <Portfolio />
      </section>
    </div>
  );
}
