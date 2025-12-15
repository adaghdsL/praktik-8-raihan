// main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom' // ← Tambahkan ini
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter> {/* ← Bungkus App dengan HashRouter */}
      <App />
    </HashRouter>
  </StrictMode>,
)