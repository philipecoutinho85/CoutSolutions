import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/internal-pages.css'
import './styles/marketing-niteroi-premium.css'
import './styles/marketing-niteroi-orbit-approved.css'
import './styles/marketing-niteroi-faq-fix.css'
import './styles/marketing-niteroi-realistic-hero.css'
import { initializeAnalytics } from './lib/analytics'

initializeAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
