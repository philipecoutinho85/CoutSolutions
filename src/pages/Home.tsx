import { ArrowRight, Rocket, TrendingUp, Calendar, CheckCircle, Users, BarChart3, PieChart, Activity, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import About from './About';
import Services from './Services';
import Portfolio from './Portfolio';
import AnimatedCounter from '../components/AnimatedCounter';
import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { motion } from 'motion/react';

export default function Home() {
  const chartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      if (ctx) {
        const chart = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
            datasets: [{
              label: 'Growth Acceleration',
              data: [5, 12, 18, 35, 62, 98],
              borderColor: '#e63946',
              backgroundColor: 'rgba(230, 57, 70, 0.2)',
              borderWidth: 4,
              pointBackgroundColor: '#e63946',
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointRadius: 6,
              pointHoverRadius: 8,
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#1e293b',
                titleFont: { size: 14, weight: 'bold' },
                bodyFont: { size: 13 },
                padding: 12,
                cornerRadius: 8,
                displayColors: false
              }
            },
            scales: {
              y: { 
                beginAtZero: true, 
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#94a3b8', font: { size: 11 } }
              },
              x: { 
                grid: { display: false },
                ticks: { color: '#94a3b8', font: { size: 11 } }
              }
            }
          }
        });
        return () => chart.destroy();
      }
    }
  }, []);

  return (
    <div className="flex flex-col w-full">
      <section id="home" className="flex flex-col justify-center px-6 py-12 lg:px-20 lg:py-20 min-h-[calc(100vh-73px)]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Column: Content */}
          <div className="flex flex-col gap-8 text-left animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-4">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e63946]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#e63946]">
                <Rocket className="h-4 w-4" />
                Hub de Inovação
              </span>
              <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                Inovação que Estrutura o <span className="text-[#e63946]">Futuro Digital</span>
              </h1>
              <p className="max-w-xl text-lg font-normal leading-relaxed text-slate-500 sm:text-xl dark:text-slate-400">
                Somos um hub de soluções digitais focado em transformar ideias em realidade através da tecnologia e inovação.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/#services"
                className="group flex h-12 min-w-[160px] items-center justify-center gap-2 rounded-lg bg-[#e63946] px-6 text-base font-bold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-[#e63946]/25"
              >
                <span>Nossos Serviços</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/#contact"
                className="flex h-12 min-w-[160px] items-center justify-center rounded-lg border-2 border-[#e63946] bg-transparent px-6 text-base font-bold text-[#e63946] transition-all hover:bg-[#e63946]/5 dark:hover:bg-[#e63946]/10"
              >
                <span>Fale Conosco</span>
              </Link>
            </div>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Cout Solutions® — Marca registrada no INPI
            </p>
            <div className="flex items-center gap-6 pt-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex -space-x-3">
                <img
                  alt="Avatar de Usuário 1"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover dark:border-slate-900"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                />
                <img
                  alt="Avatar de Usuário 2"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover dark:border-slate-900"
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80"
                />
                <img
                  alt="Avatar de Usuário 3"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover dark:border-slate-900"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80"
                />
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-bold text-slate-600 dark:border-slate-900 dark:bg-slate-800 dark:text-slate-300">
                  +2k
                </div>
              </div>
              <p>Confiam em nossas soluções</p>
            </div>
          </div>

          {/* Right Column: Image/Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex w-full items-center justify-center lg:h-full"
          >
            <motion.div 
              animate={{ 
                y: [0, -15, 0],
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative aspect-square w-full max-w-[600px] overflow-hidden rounded-3xl bg-slate-900 shadow-2xl lg:aspect-[4/3] dark:bg-slate-950"
            >
              {/* Dashboard Header Mockup */}
              <div className="absolute top-0 left-0 right-0 h-12 border-b border-white/10 bg-white/5 px-6 flex items-center justify-between backdrop-blur-md z-10">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"></div>
                  <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"></div>
                  <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div className="h-4 w-24 rounded-full bg-white/10"></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="h-3 w-3 rounded-full bg-white/20"></div>
                  </div>
                  <div className="h-7 w-7 rounded-full border border-white/10 bg-slate-800 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=40&h=40&q=80" alt="User" className="h-full w-full object-cover opacity-80" />
                  </div>
                </div>
              </div>

              {/* Dashboard Content Mockup */}
              <div className="absolute inset-0 pt-16 px-6 pb-6 grid grid-cols-12 gap-4">
                {/* Sidebar Mockup */}
                <div className="col-span-3 flex flex-col gap-4">
                  <div className="h-8 w-full rounded-lg bg-white/10"></div>
                  <div className="h-8 w-full rounded-lg bg-[#e63946]/20 border border-[#e63946]/30"></div>
                  <div className="h-8 w-full rounded-lg bg-white/5"></div>
                  <div className="h-8 w-full rounded-lg bg-white/5"></div>
                  <div className="mt-auto h-24 w-full rounded-xl bg-gradient-to-br from-[#e63946]/20 to-transparent p-3">
                    <div className="h-2 w-12 rounded bg-white/20 mb-2"></div>
                    <div className="h-2 w-20 rounded bg-white/10"></div>
                  </div>
                </div>

                {/* Main View Mockup */}
                <div className="col-span-9 flex flex-col gap-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-20 rounded-xl bg-white/5 border border-white/5 p-3 flex flex-col justify-between">
                      <Activity className="h-4 w-4 text-[#e63946]" />
                      <div className="h-2 w-12 rounded bg-white/20"></div>
                    </div>
                    <div className="h-20 rounded-xl bg-white/5 border border-white/5 p-3 flex flex-col justify-between">
                      <Globe className="h-4 w-4 text-blue-400" />
                      <div className="h-2 w-12 rounded bg-white/20"></div>
                    </div>
                    <div className="h-20 rounded-xl bg-white/5 border border-white/5 p-3 flex flex-col justify-between">
                      <Zap className="h-4 w-4 text-amber-400" />
                      <div className="h-2 w-12 rounded bg-white/20"></div>
                    </div>
                  </div>
                  <div className="flex-1 rounded-2xl bg-white/5 border border-white/5 p-4 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-3 w-24 rounded bg-white/20"></div>
                      <div className="h-3 w-16 rounded bg-white/10"></div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end gap-1 px-4">
                      {[40, 70, 45, 90, 65, 80, 55, 75, 60, 85, 50, 95].map((h, i) => (
                        <motion.div 
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 1, delay: i * 0.05 + 0.5 }}
                          className="flex-1 bg-gradient-to-t from-[#e63946] to-[#e63946]/40 rounded-t-sm opacity-60"
                        ></motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-tr from-[#e63946]/5 via-transparent to-transparent pointer-events-none"></div>
              
              {/* Floating Card */}
              <motion.div 
                animate={{ 
                  y: [0, 10, 0],
                  x: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute bottom-8 left-8 right-8 rounded-xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e63946] text-white shadow-lg shadow-[#e63946]/40">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white">Crescimento Digital</span>
                    <span className="text-xs text-slate-400">+127% em performance</span>
                  </div>
                  <div className="ml-auto">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <ArrowRight className="h-4 w-4 -rotate-45" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Decorative Elements */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-full bg-[#e63946]/20 blur-2xl"
            ></motion.div>
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-8 -left-8 -z-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl"
            ></motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative w-full overflow-hidden bg-slate-900 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,57,70,0.15),transparent_70%)]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-y-16 gap-x-8 md:grid-cols-3 lg:gap-x-16">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e63946]/20 text-[#e63946]">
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
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e63946]/20 text-[#e63946]">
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
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e63946]/20 text-[#e63946]">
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

          {/* Performance Chart - Growth Oriented */}
          <div className="mt-24 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-md">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e63946] text-white shadow-lg shadow-[#e63946]/20">
                  <TrendingUp className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">Growth Acceleration</h3>
                  <p className="text-sm text-slate-400">Escalabilidade digital e ROI para nossos parceiros</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-sm font-bold text-green-400">
                <ArrowRight className="h-4 w-4 -rotate-45" />
                <span>+240% YoY Growth</span>
              </div>
            </div>
            <div className="h-[350px] w-full">
              <canvas ref={chartRef}></canvas>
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
