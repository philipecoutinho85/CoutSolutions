import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/internal-pages.css'
import './styles/editorial-article-light.css'
import './styles/editorial-article-contrast.css'
import './styles/google-ads-niteroi-premium.css'
import './styles/editorial-mobile-ebook.css'
import './styles/marketing-niteroi-hollywood.css'
import './styles/marketing-niteroi-final-polish.css'
import './styles/marketing-niteroi-context-explain.css'
import './styles/marketing-niteroi-diagnostic-fullwidth.css'
import './styles/marketing-niteroi-mobile-spacing.css'
import './styles/marketing-niteroi-faq-readability.css'
import './styles/marketing-niteroi-origin-number-circles.css'
import './styles/marketing-niteroi-desktop-alignment.css'
import './styles/marketing-niteroi-governance-light.css'
import './styles/marketing-advogados-ux-flat.css'
import './styles/marketing-advogados-faq-contrast.css'
import './styles/marketing-advogados-final-cta.css'
import './styles/marketing-advogados-compliance.css'
import './styles/marketing-advogados-diferenca-perceptivel.css'
import './styles/marketing-advogados-motion.css'
import { initializeAnalytics } from './lib/analytics'
import { initializeMarketingNiteroiContextAccordion } from './lib/marketingNiteroiContextAccordion'

initializeAnalytics()
initializeMarketingNiteroiContextAccordion()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
