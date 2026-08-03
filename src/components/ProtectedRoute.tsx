import { Navigate, useLocation } from 'react-router-dom'

import { useAuth } from '@/hooks/useAuth'
import { supabaseConfigured } from '@/lib/supabase'

interface ProtectedRouteProps {
  children: JSX.Element
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  // When Supabase is not configured render children with a preview warning banner
  // so local dev and UI review works without needing a live Supabase project.
  if (!supabaseConfigured) {
    return (
      <>
        <div
          role="alert"
          className="fixed inset-x-0 top-0 z-[200] border-b border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-center text-sm text-amber-300 backdrop-blur-sm"
        >
          ⚠️{' '}
          <strong className="font-semibold text-amber-200">Preview mode</strong> — Supabase not
          configured. Admin features are limited to read-only seed data.
        </div>
        {/* Push content below the fixed banner */}
        <div className="pt-10">{children}</div>
      </>
    )
  }

  if (loading) {
    return <div className="min-h-screen bg-[color:var(--bg)]" />
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin" replace state={{ from: location }} />
  }

  return children
}
