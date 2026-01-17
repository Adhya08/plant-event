import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  Outlet,
  RouterProvider,
  createRouter,
  createRoute,
  createRootRoute,
} from '@tanstack/react-router'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import './index.css'

// Import components
import Navbar from './components/Navbar'
import Home from './pages/Home'
import PlantDetail from './pages/PlantDetail'

const queryClient = new QueryClient()

// Create a root route
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <footer style={{ textAlign: 'center', padding: '40px', color: '#6B7C75', fontSize: '0.9rem' }}>
        &copy; 2024 Antigravity Flora. All rights reserved. <br />
        <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Powered by TanStack Query & Router</span>
      </footer>
    </>
  ),
})

// Create index route
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

// Create detail route
const detailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/plants/$plantId',
  component: PlantDetail,
})

// Create the route tree
const routeTree = rootRoute.addChildren([indexRoute, detailRoute])

// Create the router
const router = createRouter({ routeTree })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
)
