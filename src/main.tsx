import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/internal-pages.css'
import './styles/marketing-niteroi-canonical.css'
import './styles/marketing-niteroi-home-sync.css'
import './styles/marketing-niteroi-title-half.css'
import { initializeAnalytics } from './lib/analytics'

initializeAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
