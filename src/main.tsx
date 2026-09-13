import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/internal-pages.css'
import './styles/marketing-niteroi-hollywood.css'
import './styles/marketing-niteroi-context-reorg.css'
import './styles/marketing-niteroi-context-force.css'
import './styles/marketing-niteroi-context-v4.css'
import { initializeAnalytics } from './lib/analytics'

initializeAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
