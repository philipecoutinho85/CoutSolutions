import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/internal-pages.css'
import { initializeAnalytics } from './lib/analytics'
import { initializeMarketingNiteroiContextAccordion } from './lib/marketingNiteroiContextAccordion'

initializeAnalytics()
initializeMarketingNiteroiContextAccordion()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
