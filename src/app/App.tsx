import { RouterProvider } from 'react-router'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { Providers } from './providers'
import { router } from './router'

export function App() {
  return (
    <ErrorBoundary>
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </ErrorBoundary>
  )
}
