import { createBrowserRouter } from 'react-router'
import App from './App'
import CatalogSkeleton from './components/Home/CatalogSkeleton/CatalogSkeleton'
import Loader from './components/Loader/Loader'
import { detailLoader, homeLoader, notFoundLoader } from './loaders'
import ErrorPage from './pages/Error/ErrorPage'
import Home from './pages/Home/Home'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    ErrorBoundary: ErrorPage,
    children: [
      {
        // Pathless route, so errors and the first load render below the navbar.
        ErrorBoundary: ErrorPage,
        HydrateFallback: Loader,
        children: [
          { index: true, loader: homeLoader, Component: Home, HydrateFallback: CatalogSkeleton },
          {
            path: 'game/:slug/:id',
            loader: detailLoader,
            lazy: { Component: async () => (await import('./pages/Detail/Detail')).default },
          },
          { path: '*', loader: notFoundLoader, Component: ErrorPage },
        ],
      },
    ],
  },
])
