import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { editorialArticleList } from '../data/editorialArticles.mjs';
import { leadQualificationArticle } from '../data/leadQualificationArticle.mjs';
import { salesGrowthArticle } from '../data/salesGrowthArticle.mjs';
import { claudeWatermarkArticle } from '../data/claudeWatermarkArticle.mjs';
import { applyArticleVisualOverrides } from '../data/articleVisualOverrides.mjs';

type Post = {
  slug: string;
  title: string;
  metaDescription: string;
  dateLabel: string;
  category: string;
  image: string;
  imageAlt: string;
};

const posts = applyArticleVisualOverrides([claudeWatermarkArticle, salesGrowthArticle, leadQualificationArticle, ...editorialArticleList]) as Post[];

export default function Insights() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="mb-16 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#fd3661]">Conteúdo estratégico</span>
        <h1 className="mt-4 text-4xl font-black text-slate-900 md:text-6xl">Insights & Estratégias</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-500">
          Análises sobre marketing, SEO, inteligência artificial, sites e mensuração para decisões mais claras.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {posts.map((post, index) => (
          <Link
            key={post.slug}
            to={`/insights/${post.slug}`}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-slate-50 transition-all hover:bg-slate-100 hover:shadow-xl hover:shadow-[#fd3661]/10"
          >
            <div className="flex flex-col">
              <div className="aspect-video w-full overflow-hidden bg-slate-200">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading={index < 2 ? 'eager' : 'lazy'}
                  fetchPriority={index < 2 ? 'high' : 'auto'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  width="1200"
                  height="675"
                />
              </div>

              <div className="flex flex-col p-8">
                <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <span className="inline-flex h-6 min-w-0 max-w-full items-center justify-center gap-1 rounded-full bg-slate-200/50 px-3 transition-colors group-hover:bg-[#fd3661]/10 group-hover:text-[#fd3661]">
                    <Tag className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{post.category}</span>
                  </span>
                  <span className="inline-flex h-6 flex-shrink-0 items-center justify-center gap-1 whitespace-nowrap">
                    <Clock className="h-3 w-3" /> {post.dateLabel}
                  </span>
                </div>

                <h2 className="mb-3 min-h-[3.375rem] line-clamp-2 text-xl font-bold leading-[1.35] text-slate-900 transition-colors group-hover:text-[#fd3661]">
                  {post.title}
                </h2>
                <p className="min-h-[4.5rem] line-clamp-3 text-sm leading-relaxed text-slate-500">
                  {post.metaDescription}
                </p>
              </div>
            </div>

            <div className="mt-auto flex items-center gap-2 px-8 pb-8 text-sm font-bold text-[#fd3661]">
              Ler artigo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
