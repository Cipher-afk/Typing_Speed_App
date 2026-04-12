import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TextProvider } from './HomePage/HomePage.jsx'
import { ButtonProvider,WipedProvider } from './HomePage/HomePage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TextProvider>
      <ButtonProvider>
        <WipedProvider>
          <App />
        </WipedProvider>
      </ButtonProvider>
    </TextProvider>
  </StrictMode>,
)
