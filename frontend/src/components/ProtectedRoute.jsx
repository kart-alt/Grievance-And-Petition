import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem('token')
  const userRaw = localStorage.getItem('user')
  const user = userRaw ? JSON.parse(userRaw) : null

  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-emerald-700 mb-2">403</h1>
          <p className="text-lg text-gray-700 font-semibold">Access Denied</p>
          <p className="text-sm text-gray-500 mt-2">You don't have permission to access this page.</p>
        </div>
      </div>
    )
  }

  return children
}
