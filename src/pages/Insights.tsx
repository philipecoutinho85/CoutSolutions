import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Insights() {
  const posts = [
    {
      id: 1,
      title: 'O Futuro da Inteligência Artificial no Desenvolvimento de Software',
      category: 'Tecnologia',
      date: '12 Out 2023',
      readTime: '5 min',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDR4TdbIHxUdrgfbt_pj_eagMCATc49Q_U7i_V1p7PlEzTZqkVaCD07fyB3HVCZp24Np1-fwCv0xvBeGkK8ePq-y8fI4cE7xoUCdfs_wllyc5GMefNaViidlu4nTcF4Sx5ObAehYsAO2rh8eL5t5B_OfJU9MyS7fl7ic1GXhRhs-iGyM7xItxKY8HvhFL3yHwY8t1bk0MtokyUKkTtHg_lgJ3Z-xblPUm2OkYoxqon-zATYHPCmkLxOMzsdPEFVphkmhrRIuCzVeJk',
    },
    {
      id: 2,
      title: 'Como a Cultura Ágil Transforma Equipes de Alta Performance',
      category: 'Gestão',
      date: '08 Out 2023',
      readTime: '4 min',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy6GqNVEmhEJXa7Ylilmu1kkgJdktQgbc3OtM8ZrmNrhHqjJFj7eVq3af1SRlSNDCBWbU1gfmmcWpKzIVHgNnlIBOgoe9uvOV7dr3gqnOhj8ekbF2XS0DTyyeRIK8zgT--V8uc3zPjeI3oyljAItKUJsxeRd-dqJ42C-IWbPzwUcoTJv3nqrQVfoHF4Hpt3gZcQhhUSkBygXs-pE_HI_UToYhVi8TpqWutkLyKydKFRKiY2BcpXWu-D-GUpZteSzL0703SS0A2r4s',
    },
    {
      id: 3,
      title: 'Design System: A Base para Escalar Produtos Digitais',
      category: 'Design',
      date: '25 Set 2023',
      readTime: '6 min',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbPyHhWytY5Sxkvf0HEdt7jfBePF_bRg9UB0UTWaDPwlHHQoTcpLgkSKIp7seSMWq0MpWSDMZ25OqpHStu2EnULAu3J3L67ypLI9ijOkiVoKF2xphipWB3pZfDz6vI8YNH67gSaBmeZ6l671-WiHnfIb6y54oLRFa9N7mgfhPE8LlzhwlTKVL2ujxbyg15U1vsC7hRIdrsQQhL7pvoKum6-zxLIrFt-UEnc2RYjffwBvJqK9x5jJVkYgZXom6w_zw2TmeDvZ0LOm0',
    },
    {
      id: 4,
      title: 'Arquitetura Serverless: Reduzindo Custos e Aumentando a Escalabilidade',
      category: 'Engenharia',
      date: '18 Set 2023',
      readTime: '7 min',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu9PhddqrkgXsAx_6n9Yrq5aJH43YzT5A-tF5xbjoqVuT31a17IlhNhpIPHYo_isUuLAbENgqZLx9L_XN58Kr7asMiuD6pA-4ZqeBILNJvpo61B9DrykybZghS2HL5jmOnAiZvrbXQwsRe_YvzF8kbeby7yVQXyECSJtkZe0IADaCaBIz6iHraYBU3CqsMeJtvHAl9tk0XncOZ-Vi6ZCi-e1TbN7AgNfkqyuspXBFzIl1zEjtAqqpW2RgaYgvcNkWbhEasfqm6CBg',
    },
    {
      id: 5,
      title: 'A Importância da Acessibilidade no Desenvolvimento Web Moderno',
      category: 'Desenvolvimento',
      date: '10 Set 2023',
      readTime: '5 min',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcdFrJzC190_JrTB5WMNKIbYB4XFMitI9xbercwDc9v5sOT0r7d6MfMfSvuDVJ8FiIh3jOetmZI32RWHW6NkWPd2l_cylLV72KXDm7KfPeVcu4HCn1UmuHUmPikydC81QSKUUrU-qc9Cl6D_bUr3rNugFyPkz-cJS11IsRajYQwQWKYceo89eY5xJxPSHWDzer8nyQVc8vla4ZRL3jH31QKnCA6F44eoONEQnshIvkUrtKjWPUNjfjPi1DFiJczg-_bbRucq5V3yg',
    },
    {
      id: 6,
      title: 'Estratégias de SEO Técnico para E-commerces de Grande Porte',
      category: 'Marketing',
      date: '02 Set 2023',
      readTime: '8 min',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARMnYGHjhJjdilH5qbjeJUY6dzGvoh1CT15xpyFoICborsVRbdL6rAlO1IZTwCihXhIignGSvqs2jcFLjHIGclja0pFAm3HuNPTkkaP7btLcNJIN_4ukIcQ-pv4hrkRI0WZg4l_f7Q-H9ix1Zuy02GMC7H-narkocpuvcyWHX9Qe0h40Fsc_JyTmzWWM7P3S4f4GptA5_6u-XXqwdZa6GoVT7ar2w0d6qfvfOiMcSA5PsokMh1BQyKGV5DI5shV1_wVTLU36C1b0k',
    },
  ];

  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Header Section */}
      <section className="px-6 py-16 text-center md:px-20 lg:py-24">
        <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-[#e63946]">
          Blog & Notícias
        </span>
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
          Insights & Inovação
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-500">
          Acompanhe as últimas tendências, artigos e estudos de caso sobre tecnologia, design e negócios digitais.
        </p>
      </section>

      {/* Featured Post */}
      <section className="px-6 pb-16 md:px-10 lg:px-20 xl:px-40">
        <Link to="/article/featured" className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-xl lg:flex-row">
          <div className="relative aspect-video w-full overflow-hidden lg:w-3/5 lg:aspect-auto">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAqBnfuVpco5llY0pfL_FN3ETulVbWZ8VALZl_59rjRfH1IWiizowGY0x2uoOw_ADnqAJUrs0Tb-2EylIIoa3myEhw8II2LHWoZBkfwyacicShw-YD8AuVKdt79FvtlUh73EmjznCGQku2Ufp2o9MN4FI_4COwiP6ODe6alqwodyMiizxcKkmX4F9z50Hw-70gtqhGOQUKOv98ltohsypIHuqGaHJtaWs6f7xDbTGK_7zP4APPwgKjTM7oTplufmPX_tzh3owYdr8"
              alt="Featured post"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-8 lg:w-2/5 lg:p-12">
            <div className="mb-4 flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              <span className="rounded-full bg-[#e63946]/10 px-3 py-1 text-[#e63946]">Destaque</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> 20 Out 2023</span>
            </div>
            <h2 className="mb-4 text-2xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#e63946] md:text-3xl">
              A Evolução da Web3 e o Impacto nos Negócios Tradicionais
            </h2>
            <p className="mb-8 text-base leading-relaxed text-slate-600">
              Descubra como a descentralização e as novas tecnologias blockchain estão redefinindo modelos de negócios e criando novas oportunidades de mercado para empresas de todos os tamanhos.
            </p>
            <div className="mt-auto flex items-center font-bold text-[#e63946]">
              Ler artigo completo <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </section>

      {/* Grid Posts */}
      <section className="px-6 pb-24 md:px-10 lg:px-20 xl:px-40">
        <div className="mb-10 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-slate-900">Últimas Publicações</h3>
          <div className="hidden items-center gap-2 md:flex">
            <span className="text-sm font-bold text-slate-500">Filtrar por:</span>
            <select aria-label="Filtrar artigos por tema" className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 outline-none focus:border-[#e63946]">
              <option>Todos os temas</option>
              <option>Tecnologia</option>
              <option>Design</option>
              <option>Negócios</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.id} to={`/article/${post.id}`} className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                  <span className="flex items-center gap-1 text-[#e63946]"><Tag className="h-3 w-3" /> {post.category}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                </div>
                <h4 className="mb-4 text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#e63946]">
                  {post.title}
                </h4>
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm font-medium text-slate-500">{post.date}</span>
                  <ArrowRight className="h-5 w-5 text-slate-400 transition-colors group-hover:text-[#e63946]" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <button className="rounded-lg border-2 border-slate-200 bg-transparent px-8 py-3 text-sm font-bold text-slate-600 transition-colors hover:border-[#e63946] hover:text-[#e63946]">
            Carregar mais artigos
          </button>
        </div>
      </section>
    </div>
  );
}
