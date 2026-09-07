import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import InnovationSculpture from './InnovationSculpture';

const chapters = [
  { name: 'Inteligência', title: 'Uma operação que conversa.', text: 'Quando ferramentas, dados e equipes trabalham conectados, a tecnologia passa a fazer parte da solução.', items: ['Automação de processos e atendimento', 'Integração entre formulários, sistemas e CRM', 'IA aplicada a tarefas e decisões do negócio'], link: '/servicos/automacao-com-ia', cta: 'Conheça as possibilidades de automação' },
  { name: 'Experiência', title: 'Uma marca que se torna experiência.', text: 'Cada interação pode esclarecer seu valor. Construímos a jornada entre descobrir sua empresa, confiar na proposta e iniciar uma conversa.', items: ['Sites e landing pages com direção criativa', 'Conteúdo, navegação e conversão conectados', 'Desenvolvimento responsivo e acessível'], link: '/servicos/criacao-de-sites', cta: 'Explore nossas experiências digitais' },
  { name: 'Crescimento', title: 'Uma estratégia que encontra seu público.', text: 'Aproximamos intenção de busca, aquisição e mensuração para que as decisões comerciais tenham contexto.', items: ['SEO técnico e conteúdo orientado à busca', 'Tráfego pago conectado à jornada comercial', 'Rastreamento de origem e análise de oportunidades'], link: '/servicos/seo', cta: 'Conheça nossa abordagem de crescimento' }
];

export default function InnovationStory() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'));
      let nearest = 0, distance = Infinity;
      chapters.forEach((chapter, index) => {
        const d = Math.abs(chapter.getBoundingClientRect().top - innerHeight * .36);
        if (d < distance) { nearest = index; distance = d; }
      });
      progressRef.current = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
      setActive(nearest);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule);
    update();
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', schedule); removeEventListener('resize', schedule); };
  }, []);
  const go = (index: number) => {
    rootRef.current?.querySelector(`[data-chapter="${index}"]`)?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return <section id="services" className="cout-story" ref={rootRef} aria-labelledby="story-title">
    <div className="innovation-wrap cout-story-header"><p className="innovation-eyebrow">01 / UM ECOSSISTEMA EM MOVIMENTO</p><h2 id="story-title">Complexidade encontra direção.<br /><em>Possibilidade encontra execução.</em></h2><p>Explore como conectamos as frentes do seu negócio.</p></div>
    <div className="innovation-wrap cout-story-grid">
      <div className="cout-story-stage"><div className="cout-story-stage-inner"><InnovationSculpture mode={active} onSelect={go} progressRef={progressRef} dark /><div className="cout-chapter-nav" role="group" aria-label="Navegar pelo ecossistema">{chapters.map((chapter, index) => <button key={chapter.name} onClick={() => go(index)} aria-pressed={active === index}><span>0{index + 1}</span>{chapter.name}</button>)}</div></div></div>
      <div className="cout-story-chapters">{chapters.map((chapter, index) => <article key={chapter.name} id={`cout-chapter-${index}`} data-chapter={index} className={active === index ? 'is-active' : ''}><span className="cout-chapter-number">0{index + 1} / {chapter.name}</span><h3>{chapter.title}</h3><p>{chapter.text}</p><ul>{chapter.items.map(item => <li key={item}>{item}</li>)}</ul><Link to={chapter.link}>{chapter.cta}<ArrowUpRight size={18} /></Link></article>)}</div>
    </div>
  </section>;
}
