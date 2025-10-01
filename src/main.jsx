import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterApp } from './router/RouterApp'
import { LanguangeProvider } from './LanguageContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguangeProvider>
      <RouterApp />
    </LanguangeProvider>
  </StrictMode>,
)
