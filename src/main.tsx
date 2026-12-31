import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { GlobalStyle } from './global-styles'

const container = document.getElementById('root')!

const app = (
  <StrictMode>
    <GlobalStyle />
    <App />
  </StrictMode>
)

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
