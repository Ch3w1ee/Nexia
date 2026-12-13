import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('У документі немає елемента root.')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
