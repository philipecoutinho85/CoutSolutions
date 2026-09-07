import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Home from './pages/Home';
import { faqItems } from './components/HomeFaq';

export function render() {
  return renderToString(<MemoryRouter initialEntries={['/']}><main><Home /></main></MemoryRouter>);
}

export const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  '@id': 'https://www.coutsolutions.com.br/#faq',
  mainEntity: faqItems.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }))
};
