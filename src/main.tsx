import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/internal-pages.css'
import { initializeAnalytics } from './lib/analytics'
import { initializeMarketingNiteroiContextAccordion } from './lib/marketingNiteroiContextAccordion'

initializeAnalytics()
initializeMarketingNiteroiContextAccordion()

// Preserve the already visible prerender while the priority page chunk downloads.
const route = window.location.pathname.replace(/\/$/, '') || '/'
const preload = route === '/' ? import('./pages/Home')
  : route === '/criacao-de-sites-em-niteroi' ? import('./pages/CriacaoDeSitesNiteroiPriority')
  : route === '/agencia-de-marketing-em-niteroi' ? import('./pages/MarketingNiteroi')
  : Promise.resolve()

function mount() {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode><App /></React.StrictMode>,
  )
}
void preload.then(mount, mount)
