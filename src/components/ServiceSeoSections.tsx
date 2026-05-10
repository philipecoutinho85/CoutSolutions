import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';

type LinkItem = {
  label: string;
  path: string;
};

type ServiceSeoSectionsProps = {
  audience: string[];
  problems: string[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
  relatedLinks?: LinkItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
};

export default function ServiceSeoSections({
  audience,
  problems,
  faq,
  relatedLinks = [],
  ctaTitle,
  ctaDescription,
  ctaLabel
}: ServiceSeoSectionsProps) {
  return (
    <>
      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-950/60">
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Para quem é</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
              Empresas que precisam transformar presença digital em resultado prático
            </h2>
            <div className="mt-8 space-y-4">
              {audience.map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Problemas que resolvemos</span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
              Menos improviso, mais estrutura comercial e técnica
            </h2>
            <div className="mt-8 space-y-4">
              {problems.map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {relatedLinks.length > 0 && (
        <section className="bg-slate-50 px-6 py-16 lg:px-20 dark:bg-slate-950/50">
          <div className="mx-auto max-w-7xl">
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">Serviços relacionados</span>
            <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
              Continue estruturando sua presença digital
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {relatedLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 font-bold text-slate-900 transition-all hover:border-[#fd3661]/50 hover:text-[#fd3661] hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white px-6 py-20 lg:px-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl">
          <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#fd3661]">FAQ</span>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Perguntas frequentes
          </h2>
          <div className="mt-10 space-y-4">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/60">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-bold text-slate-900 dark:text-white">
                  <span className="flex items-start gap-3">
                    <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                    {item.question}
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 lg:px-20 dark:bg-slate-950/50">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 p-10 text-center text-white shadow-2xl lg:p-16">
          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">{ctaTitle}</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{ctaDescription}</p>
          <a
            href="/#contact"
            className="mx-auto mt-8 inline-flex h-14 min-w-[240px] items-center justify-center gap-2 rounded-lg bg-[#fd3661] px-8 text-lg font-bold text-white transition-all hover:bg-red-600"
          >
            {ctaLabel}
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </>
  );
}
