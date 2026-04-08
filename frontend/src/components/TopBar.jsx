import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function TopBar({ user, onLogout }) {
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const navLinks = [
    { name: 'Grievances', path: '/grievances', roles: ['Citizen', 'Officer', 'Admin'] },
    { name: 'Submit', path: '/submit', roles: ['Officer', 'Admin'] },
    { name: 'Petitions', path: '/petitions', roles: ['Officer', 'Admin'] },
    { name: 'Admin', path: '/admin', roles: ['Officer', 'Admin'] }
  ]

  // Filter tabs based on user role
  const visibleLinks = navLinks.filter(link => link.roles.includes(user?.role))

  const handleLogout = () => {
    onLogout()
    // Trigger state update in App component
    window.dispatchEvent(new CustomEvent('customStorageUpdate', { detail: 'userUpdated' }))
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow">
      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigate('/grievances')}
          >
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 h-8 w-8 rounded-lg flex items-center justify-center mr-3 shadow-lg">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">PulseHub</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex gap-8">
            {visibleLinks.map(link => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(link.path)
                }}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-emerald-600 border-b-2 border-emerald-600'
                    : 'text-gray-700 hover:text-emerald-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {user?.name?.[0] || 'U'}
              </div>
              <span className="hidden sm:inline text-sm font-medium text-gray-700">
                {user?.name}
              </span>
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50">
                <div className="p-4 border-b">
                  <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-600">{user?.email}</p>
                  <span className="inline-block mt-2 px-2 py-1 bg-emerald-100 text-emerald-800 text-xs rounded capitalize">
                    {user?.role}
                  </span>
                </div>

                <div className="p-2 border-t">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
