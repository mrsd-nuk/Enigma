import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AutentifikacijaProvider } from './context/Autentifikacija.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AutentifikacijaProvider>
      <App />
    </AutentifikacijaProvider>
  </React.StrictMode>,
)