// FILE: foldenew/src/App.tsx
import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { Layout } from './components/Layout'

const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })))
const Societies = lazy(() => import('./pages/Societies').then((m) => ({ default: m.Societies })))
const Events = lazy(() => import('./pages/Events').then((m) => ({ default: m.Events })))
const AI = lazy(() => import('./pages/AI').then((m) => ({ default: m.AI })))

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-neon-cyan border-t-transparent" />
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <PageWrapper>
                  <Dashboard />
                </PageWrapper>
              }
            />
            <Route
              path="societies"
              element={
                <PageWrapper>
                  <Societies />
                </PageWrapper>
              }
            />
            <Route
              path="events"
              element={
                <PageWrapper>
                  <Events />
                </PageWrapper>
              }
            />
            <Route
              path="ai"
              element={
                <PageWrapper>
                  <AI />
                </PageWrapper>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
