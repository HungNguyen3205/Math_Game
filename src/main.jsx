import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CrazyMathGame from './CrazyMathGame.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CrazyMathGame />
  </StrictMode>,
)
