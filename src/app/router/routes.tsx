import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Layout } from '@/app/router/layout'
import { PageLoader } from '@/app/router/page-loader'

const UsersPage = lazy(() => import('@/pages/users/ui/users-page').then(m => ({ default: m.UsersPage })))
const UserDetailPage = lazy(() => import('@/pages/user-detail/ui/user-detail-page').then(m => ({ default: m.UserDetailPage })))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/users" replace />,
      },
      {
        path: 'users',
        element: (
          <Suspense fallback={<PageLoader />}>
            <UsersPage />
          </Suspense>
        ),
      },
      {
        path: 'users/:id',
        element: (
          <Suspense fallback={<PageLoader />}>
            <UserDetailPage />
          </Suspense>
        ),
      },
    ],
  },
])
