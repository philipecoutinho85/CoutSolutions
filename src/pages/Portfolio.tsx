import { ArrowRight, Star } from 'lucide-react';

export default function Portfolio() {
  return (
    <div className="flex flex-col w-full">
      {/* Success Cases Section */}
      <section className="px-6 py-16 md:px-20 lg:px-40 lg:py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-[#e63946]">
              Portfólio
            </span>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Cases de Sucesso
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-500">
              Exploramos a fronteira da tecnologia para entregar resultados tangíveis aos nossos parceiros globais.
            </p>
          </div>
          <button className="flex items-center gap-2 border-b-2 border-[#e63946] pb-1 font-bold text-slate-900 transition-all hover:gap-4">
            Ver todos os projetos <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Case Card 1 */}
          <div className="group relative flex flex-col gap-5 rounded-xl bg-white p-6 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(255,87,87,0.2)] border border-slate-100 hover:border-[#e63946]/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div
              className="relative aspect-video w-full overflow-hidden rounded-lg bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-[1.02]"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBk7i9ZFp08aZD75U3qyCVwzt_Mql-icgMFu2l6a6ZmdP0isNkTViMwOlJ640t_Wl0sHo6DY9TsWh_NcS7A-zAJzzk_btFHjx0-SvTcA6iI1ERLdioybS1Gpb_izTcR8BBCkT6LjONp050jNOUQKBJ0IBGYBIcxjFYoWXIT6IjvUJCt4Fu--dwEGeJNvOmfmjt-wjT4W3ZfUKW5C1o_qDdM4zzTnAa37IJoNTgMNaoiKAQW9jLfxpJOzRLuV_LbBtdzoiDJR0nDt2g")',
              }}
            ></div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">Expansão de E-commerce</h3>
                <span className="rounded bg-[#e63946]/10 px-2 py-1 text-xs font-bold text-[#e63946]">
                  Escala
                </span>
              </div>
              <p className="text-2xl font-extrabold tracking-tight text-[#e63946]">
                +150% de crescimento
              </p>
              <p className="text-sm font-medium leading-relaxed text-slate-600">
                Implementação de estratégia de varejo global focada em arquitetura em nuvem e sistemas de alta disponibilidade.
              </p>
            </div>
          </div>

          {/* Case Card 2 */}
          <div className="group relative flex flex-col gap-5 rounded-xl bg-white p-6 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(255,87,87,0.2)] border border-slate-100 hover:border-[#e63946]/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div
              className="relative aspect-video w-full overflow-hidden rounded-lg bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-[1.02]"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA7tmXawZa2RYI_tKmKcjB59BOJhtKg8KDAC-MO_dl6ZrJ69B_3TP99C2GnEIiVvrPSKdPLCJKJqdeplYWDTnvkyN0gEgxS9_U4T9DFyPzIS4OJPa5X39rPqFxuezBNPPIWR3W4OYAuH1cNi1acEMvA42uOvH2TG-q6EbD5ytKBYoUJFsW59QqAxzII4t-FRwYqxlcfVOuGu8kza1f371-cT18t7YAaxC4xbfl8Y9kQcQxyho-lESyZ7KtE9UczzMEZ_2wT6_1uLeI")',
              }}
            ></div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">Plataforma Fintech</h3>
                <span className="rounded bg-[#e63946]/10 px-2 py-1 text-xs font-bold text-[#e63946]">
                  Segurança
                </span>
              </div>
              <p className="text-2xl font-extrabold tracking-tight text-[#e63946]">
                99.9% de Uptime
              </p>
              <p className="text-sm font-medium leading-relaxed text-slate-600">
                Reengenharia da infraestrutura bancária para suportar milhões de transações simultâneas de forma segura.
              </p>
            </div>
          </div>

          {/* Case Card 3 */}
          <div className="group relative flex flex-col gap-5 rounded-xl bg-white p-6 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(255,87,87,0.2)] border border-slate-100 hover:border-[#e63946]/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div
              className="relative aspect-video w-full overflow-hidden rounded-lg bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-[1.02]"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA38DZgB8dTfaHXr_ZyE_ZCMVuHN9ZFPPHG4DnoxobyvtY3qV2gaDErS3mugo03fecnwTY0nEx3pmZe20_4QZxqHENGf5TJ2eXBUaBBPXW7L2mLG9vxoiidc8PDIVB0b9-Rr6BIhp1xFLVUNXPkK6sMCSVaGFQer3h7zQekpoyyqzdE6wZr9_gtPTmmxYoQpK9WyqY25JHwkU-lzXEGQpLO-PKjOAf9afMA-OjS2wftE1yEmA5fgxbsSLbS6fX00fQjAQYWHuBvlIA")',
              }}
            ></div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">Otimização SaaS</h3>
                <span className="rounded bg-[#e63946]/10 px-2 py-1 text-xs font-bold text-[#e63946]">
                  Eficiência
                </span>
              </div>
              <p className="text-2xl font-extrabold tracking-tight text-[#e63946]">
                40% de Redução de Custos
              </p>
              <p className="text-sm font-medium leading-relaxed text-slate-600">
                Automação de infraestrutura e migração serverless para software como serviço em escala corporativa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-slate-100 bg-slate-50 px-6 py-20 md:px-20 lg:px-40 lg:py-28">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-[#e63946]">
            Vozes do Sucesso
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            O que dizem nossos parceiros
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Testimonial 1 */}
          <div className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
            <div className="mb-6 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#e63946] text-[#e63946]" />
              ))}
            </div>
            <blockquote className="mb-8 grow text-lg font-medium italic leading-relaxed text-slate-900">
              "A CoutSolutions transformou nosso roteiro técnico. Sua abordagem minimalista para problemas complexos é incomparável na indústria hoje."
            </blockquote>
            <div className="flex items-center gap-4">
              <div
                className="h-12 w-12 rounded-full bg-cover bg-center bg-no-repeat ring-2 ring-[#e63946]/20"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBJAxEATWAO7blPwggoo33OngQqxEF4srK25DuMB2ucD-_SoxCq8nuZ1SdD9VlMAeaTWGwxsRJcSSVKIp7KkZJ1UnyrEDRLJJZi6fp9FgKyUZoFAwzjvjQc7QZIodutj25gFrcE3BlBFRYJybNp-j-rhO-fPIrosqRJhr_8a2Q9mb8WqJArmMoFX_t26Ytp1o3nvlZR2rjE035aedpi2J-DT27Log2bUUcjfVu_eGZfEw7B_zDNTaYjw2NtvVHukBad0H06cPelgtw")',
                }}
              ></div>
              <div>
                <p className="text-base font-bold text-slate-900">Alex Rivera</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  CTO @ NexTech
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
            <div className="mb-6 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#e63946] text-[#e63946]" />
              ))}
            </div>
            <blockquote className="mb-8 grow text-lg font-medium italic leading-relaxed text-slate-900">
              "O nível de sofisticação em suas entregas superou nossas expectativas. Altamente recomendado para escalonamento tecnológico e arquitetura moderna."
            </blockquote>
            <div className="flex items-center gap-4">
              <div
                className="h-12 w-12 rounded-full bg-cover bg-center bg-no-repeat ring-2 ring-[#e63946]/20"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCpZLVGj6yAANUY8uLa56GeC44lwFYXSjpNR9tQ2rqo4mcvWaTwfkz7T2VuuRCI4C8schxXw3J0lwVr3p6KR97RV8L3BD-TZkXQidjBsJyECbCXwKllHCqg3Yk5eI7uYh44p6HgQHxSJyYU2ZYLNTVAK1Xn5Hht42agF0vjUrmRN4CQRD3YzAMlvHTTjzpSnhd-iUek-MSMFXxs7uUGnGT0DvNlZMF1eJoydYADPibI-hLOenm9RUuOI_mL-4_sffPOob-ZUvvoMls")',
                }}
              ></div>
              <div>
                <p className="text-base font-bold text-slate-900">Sarah Chen</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Fundadora @ Bloom Digital
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
            <div className="mb-6 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#e63946] text-[#e63946]" />
              ))}
            </div>
            <blockquote className="mb-8 grow text-lg font-medium italic leading-relaxed text-slate-900">
              "Limpo, eficiente e profissional. Os resultados falaram por si mesmos no primeiro trimestre de implementação. Um divisor de águas."
            </blockquote>
            <div className="flex items-center gap-4">
              <div
                className="h-12 w-12 rounded-full bg-cover bg-center bg-no-repeat ring-2 ring-[#e63946]/20"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBDUP6q0vgUqhCqpcKCHE4nLDf8ZbcNbiYTAFFrmIG8bbTcViKpXWPNccJJLDY1K1fXCYVasd-8W8xMPJV2bKJXF3fcfNmFbWLBgL7coRaQzUKgS7LphUzOE-FADuppVvAt9ramBtAgyMAUf-C1dW9c4NV90gibsw6rQLZE9JojDinWD1QT8uLfGvTHOMnLGeDIs9jqA0m93B0CPCKX15eQ2WkkWJPCBYes5tyAs0vSmd1o3p-qekArzD1Spw8x6Jl_8k8Kw7Zd6lw")',
                }}
              ></div>
              <div>
                <p className="text-base font-bold text-slate-900">Marcio Silva</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  VP de Produto @ SwiftPay
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
