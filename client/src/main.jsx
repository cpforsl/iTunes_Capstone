import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Bootstrap CSS baseline
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'

createRoot(document.getElementById('root')).render(<App />)
