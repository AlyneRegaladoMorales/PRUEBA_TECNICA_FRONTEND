import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Form from './components/Form'
import Table from './components/Table'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Table/>
  </StrictMode>,
)
