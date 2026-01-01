import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import './styles/index.css'
import { LocaleProvider } from '@/provider/LocaleProvider.jsx'


createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <LocaleProvider defaultValue="ko">
    <App />
    </LocaleProvider>
  // </StrictMode>
)
