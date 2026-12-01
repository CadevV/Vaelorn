import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { healthRpg } from "./services/apiRpg"
import { BrowserRouter } from 'react-router-dom'

healthRpg().catch((error) => {
  console.error("Erro ao buscar dados da API:", error);
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <App />
    </BrowserRouter>
  </StrictMode>,
)
