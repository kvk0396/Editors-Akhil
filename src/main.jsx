import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './custom.css'
import App from './App.jsx'
// 👉 Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'

// 👉 (Optional) Import Bootstrap JS if needed (for modals, dropdowns, etc.)
// import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
