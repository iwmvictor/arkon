import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import './App.css'

const root = document.getElementById('root')
const app = <App path={location.pathname.replace(/\/$/, '') || '/'} />
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
