import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App.jsx'
import '@fontsource/sansita/400.css' // Sansita across the whole site: body text
import '@fontsource/sansita/700.css' // headings
import '@fontsource/sansita/800.css' // extra-bold headings
import './styles/index.css'

const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)