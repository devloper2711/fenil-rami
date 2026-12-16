import React, { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AdminAuthProvider } from '../context/AdminAuthContext'
import { AdminToastProvider } from './AdminToast'

export default function AdminProviders({ children }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: 1000 * 60 * 5,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <AdminAuthProvider>
        <AdminToastProvider>{children}</AdminToastProvider>
      </AdminAuthProvider>
    </QueryClientProvider>
  )
}
