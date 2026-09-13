import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/internal-pages.css'
import './styles/marketing-niteroi-redesign.css'
import './styles/marketing-niteroi-hero-cleanup.css'
import './styles/marketing-niteroi-title-scale.css'
import './styles/marketing-niteroi-context-impact.css'
import { initializeAnalytics } from './lib/analytics'

initializeAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
