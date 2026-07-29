import { ArrowRight, Quote, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const reviews = [
  {
    name: 'Felipe Cabral',
    text: 'Atendimento excelente e serviço de 100% qualidade. Recomendo!!!'
  },
  {
    name: 'Daniel Daltro',
    text: 'Super atenciosos e profissionais. Cumprem bem prazos e as metas.'
  },
  {
    name: 'Luan Alves',
    text: 'Serviço Ágil, Rápido e Eficiente, totalmente recomendável.'
  },
  {
    name: 'Etyenne Porto de Araújo',
    text: 'Excelência e competência, equipe responsável e comprometida. Ótimo atendimento ao cliente. Recomendo!'
  },
  {
    name: 'Fernanda Homem',
    text: 'Excelente agência, com profissionais comprometidos. Recomendo'
  },
  {
    name: 'Gih Viana',
    text: 'Qualidade e agilidade. Super indico'
  }
];

export default function GoogleTestimonials() {
  return (
    <section className="bg-white px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fd3661]">Quem contrata, recomenda</span>
          <h2 id="reviews-title" className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">Avaliações reais publicadas no Google.</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">Relatos fornecidos por clientes e contatos da Cout Solutions. A grafia foi preservada e nenhuma fotografia foi necessária para apresentar a prova social.</p>
          <div className="mt-7 inline-flex items-center gap-4 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <div className="flex items-center gap-1 text-[#fd3661]" aria-label="Cinco estrelas">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}</div>
            <strong className="text-sm font-semibold text-slate-950">5,0 no Google</strong>
            <span className="text-sm text-slate-500">12 avaliações</span>
          </div>
        </div>

        <div className="mt-14 flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {reviews.map((review) => (
            <article key={review.name} className="min-w-[84%] snap-center rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,0.055)] sm:min-w-[48%] lg:min-w-0">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-[#fd3661]" aria-hidden="true">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}</div>
                <Quote className="h-6 w-6 text-slate-200" />
              </div>
              <blockquote className="mt-6 text-base leading-relaxed text-slate-700">“{review.text}”</blockquote>
              <footer className="mt-7 border-t border-slate-100 pt-5">
                <strong className="block text-sm font-semibold text-slate-950">{review.name}</strong>
                <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-slate-400">Avaliação publicada no Google</span>
              </footer>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/provas-comerciais" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:border-slate-950 hover:shadow-lg">Como validamos provas e depoimentos <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
