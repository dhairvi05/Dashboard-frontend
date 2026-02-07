import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

if (typeof window !== "undefined") {
  (window as any).dataLayer = (window as any).dataLayer || [];
}

console.log("MAIN.TSX LOADED");

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
