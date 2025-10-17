import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../rule-management-system/src/index.css'
import App from '../rule-management-system/src/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
