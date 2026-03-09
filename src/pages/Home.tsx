import { ArrowRight, Rocket, TrendingUp, Calendar, CheckCircle, Users, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import About from './About';
import Services from './Services';
import Portfolio from './Portfolio';
import AnimatedCounter from '../components/AnimatedCounter';
import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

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
              label: 'Crescimento de Leads',
              data: [12, 19, 15, 25, 32, 45],
              borderColor: '#e63946',
              backgroundColor: 'rgba(230, 57, 70, 0.1)',
              borderWidth: 3,
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false }
            },
            scales: {
              y: { beginAtZero: true, grid: { display: false } },
              x: { grid: { display: false } }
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
              <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Inovação que Estrutura o <span className="text-[#e63946]">Futuro Digital</span>
              </h1>
              <p className="max-w-xl text-lg font-normal leading-relaxed text-slate-500 sm:text-xl">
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
                className="flex h-12 min-w-[160px] items-center justify-center rounded-lg border-2 border-[#e63946] bg-transparent px-6 text-base font-bold text-[#e63946] transition-all hover:bg-[#e63946]/5"
              >
                <span>Fale Conosco</span>
              </Link>
            </div>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
              Cout Solutions® — Marca registrada no INPI
            </p>
            <div className="flex items-center gap-6 pt-4 text-sm text-slate-500">
              <div className="flex -space-x-3">
                <img
                  alt="Avatar de Usuário 1"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                />
                <img
                  alt="Avatar de Usuário 2"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80"
                />
                <img
                  alt="Avatar de Usuário 3"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80"
                />
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-bold text-slate-600">
                  +2k
                </div>
              </div>
              <p>Confiam em nossas soluções</p>
            </div>
          </div>

          {/* Right Column: Image/Mockup */}
          <div className="relative flex w-full items-center justify-center lg:h-full">
            <div className="relative aspect-square w-full max-w-[600px] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 shadow-2xl lg:aspect-[4/3]">
              <img
                alt="Interface moderna de painel digital"
                className="absolute inset-0 h-full w-full object-cover opacity-90 mix-blend-overlay"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0-HDrdJvOLpANdC443vkax01G2cKc_72RNKPFmoo7bRxJ7bHNegc_8mMsBifrFgitYCF0dpioHKqBDmT9y3EK4qvh6DGVW9NO4RmtQSYF0zHShVqm5gSjE2hpYfCSy7_YrwM2KHOdDFJMcuyqGXll04xLzElskOB9GTNuK8twy19rlcEZ4KrABoHO9AIFe_d5hciglpMKkeXNsl7evM4V8Q6G6O69Y0baRZ5fqv0JiXNmlJXNGXwy7AioXaZPuX5G_Df2wYKnyyc"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#e63946]/10 via-transparent to-transparent"></div>
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 rounded-xl border border-white/50 bg-white/90 p-4 shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e63946]/20 text-[#e63946]">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">Crescimento Digital</span>
                    <span className="text-xs text-slate-500">+127% em performance</span>
                  </div>
                  <div className="ml-auto">
                    <ArrowRight className="h-5 w-5 -rotate-45 text-green-500" />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-full bg-[#e63946]/20 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 -z-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative w-full overflow-hidden bg-slate-900 py-20 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,57,70,0.1),transparent_70%)]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e63946]/20 text-[#e63946]">
                <Calendar className="h-8 w-8" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-5xl font-black tracking-tighter sm:text-6xl lg:text-7xl">
                  <AnimatedCounter from={0} to={10} prefix="+" suffix=" anos" />
                </span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                  De experiência no mercado
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e63946]/20 text-[#e63946]">
                <CheckCircle className="h-8 w-8" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-5xl font-black tracking-tighter sm:text-6xl lg:text-7xl">
                  <AnimatedCounter from={0} to={800} prefix="+" suffix=" Projetos" />
                </span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                  Entregues com excelência
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e63946]/20 text-[#e63946]">
                <Users className="h-8 w-8" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-5xl font-black tracking-tighter sm:text-6xl lg:text-7xl">
                  <AnimatedCounter from={0} to={40} prefix="+ de " />
                </span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                  Clientes Satisfeitos
                </span>
              </div>
            </div>
          </div>

          {/* Performance Chart */}
          <div className="mt-20 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e63946]/20 text-[#e63946]">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Performance de Crescimento</h3>
                <p className="text-sm text-slate-400">Métricas de leads gerados para nossos parceiros</p>
              </div>
            </div>
            <div className="h-[300px] w-full">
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
