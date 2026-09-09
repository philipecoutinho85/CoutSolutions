import { useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ImmersiveExperience from '../components/experience/ImmersiveExperience';
import { applySeoMeta, createJsonLdScript } from '../lib/seoMeta';
import { useLanguage } from '../lib/experienceLanguage';
import '../styles/immersive-experience.css';

export default function Home() {
  const location = useLocation(); const navigate = useNavigate(); const language = useLanguage();
  const onProject = useCallback(() => navigate({ pathname: '/', search: location.search, hash: 'contact' }), [navigate, location.search]);
  useEffect(() => {
    document.documentElement.classList.add('cout-immersive-active');
    return () => document.documentElement.classList.remove('cout-immersive-active');
  }, []);
  useEffect(() => {
    const title = 'CoutSolutions | Digital Experience & Growth Systems';
    const description = language === 'pt' ? 'Experiências digitais que conectam criatividade, tecnologia, inteligência e crescimento. 100% digital. Brasil e mundo.' : 'Digital experiences connecting creativity, technology, intelligence and growth. 100% digital. Brazil & Worldwide.';
    const cleanup = applySeoMeta({ title, description, canonicalUrl: 'https://www.coutsolutions.com.br/', ogImage: 'https://www.coutsolutions.com.br/logo.svg' });
    const jsonCleanup = createJsonLdScript('json-ld-home-experience', { '@context': 'https://schema.org', '@type': 'WebPage', '@id': 'https://www.coutsolutions.com.br/#homepage', url: 'https://www.coutsolutions.com.br/', name: title, description, inLanguage: language === 'pt' ? 'pt-BR' : 'en', about: { '@id': 'https://www.coutsolutions.com.br/#organization' } });
    return () => { cleanup(); jsonCleanup(); };
  }, [language]);
  useEffect(() => {
    const map: Record<string, string> = { '#home': 'inicio', '#services': 'solucoes', '#about': 'sobre', '#content': 'next', '#insights': 'next' };
    const id = map[location.hash]; if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [location.hash]);
  return <ImmersiveExperience onProject={onProject} />;
}
