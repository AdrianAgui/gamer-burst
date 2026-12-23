import CartProvider from '@/context/cart/CartProvider'
import { theme } from '@/theme'
import '@fontsource-variable/work-sans'
import CssBaseline from '@mui/material/CssBaseline'
import GlobalStyles from '@mui/material/GlobalStyles'
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import { router } from './router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StyledEngineProvider enableCssLayer>
      {/* MUI injects its styles first, so the layer order has to be declared here and not in index.css. */}
      <GlobalStyles styles='@layer theme, base, mui, components, utilities;' />
      <ThemeProvider theme={theme} defaultMode='light'>
        <CssBaseline enableColorScheme />
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>,
)
