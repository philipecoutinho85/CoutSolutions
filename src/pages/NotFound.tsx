import { useEffect } from 'react';
import { applySeoMeta } from '../lib/seoMeta';
export default function NotFound() {
  useEffect(() => applySeoMeta({ title: 'Página não encontrada | Cout Solutions', description: 'Esta página não existe. Encontre ferramentas e conteúdos da Cout Solutions.', canonicalUrl: 'https://www.coutsolutions.com.br/404', robots: 'noindex, follow' }), []);
  return <section style={{ padding: '100px 24px', maxWidth: 900, margin: 'auto', color: '#fff' }}><p style={{ color: '#fd3661', fontWeight: 700 }}>404</p><h1 style={{ fontSize: 'clamp(2rem,5vw,4rem)', margin: '12px 0' }}>Esta página não foi encontrada.</h1><p>O endereço pode estar incorreto ou a página pode ter sido removida.</p><p style={{ marginTop: 24 }}><a href="/">Voltar ao início</a> · <a href="/ferramentas">Explorar ferramentas</a> · <a href="/insights">Ler Insights</a></p></section>;
}
