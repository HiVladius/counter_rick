import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App mediaUrl="https://youtu.be/XO43hYFRSbs?si=TeEb00kFB4Anib4s"/>
  </StrictMode>,
)
