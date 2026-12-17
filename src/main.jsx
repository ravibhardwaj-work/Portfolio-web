// Load React's browser tools and our main component.
import { createRoot } from 'react-dom/client'
import App from './App'

// Load local fonts first so our CSS can use them.
import '@fontsource-variable/manrope'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import './styles/main.css'

// Put the portfolio inside the root element in index.html.
createRoot(document.getElementById('root')).render(<App />)
