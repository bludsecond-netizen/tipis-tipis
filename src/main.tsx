import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { CartProvider } from './lib/cart'
import { I18nProvider } from './lib/i18n'
import { RouterProvider } from './lib/router'
import './styles/base.css'
import './styles/layout.css'
import './styles/pages.css'
import './styles/cart.css'

history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <RouterProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </RouterProvider>
    </I18nProvider>
  </StrictMode>,
)
