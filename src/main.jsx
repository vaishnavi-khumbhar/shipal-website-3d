import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App.jsx'
// Headings: Sora (same as cogoport.com) — loaded from Google Fonts in index.html
// Paragraphs, menu, buttons and all other text: Jost
import '@fontsource-variable/jost'
import './styles/index.css'

const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)