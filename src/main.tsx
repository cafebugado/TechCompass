import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles/global.css'
import { removeLegacyDatabase } from './lib/storage'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root não encontrado em index.html')

removeLegacyDatabase()

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
