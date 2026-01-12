import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    {/* BrowserRouter lets you open another component/page inside the same React app without full page reload
it watches the URL and swaps the component in the view instead of loading a new HTML file */}
    
  </StrictMode>,
)
