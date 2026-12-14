import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Css/index.css'
import './Css/EricCss/Eric.css'
import './Css/KaseyCss/Kasey.css'
import './Css/MahmoudCss/Mahmoud.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
