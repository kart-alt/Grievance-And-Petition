import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Search, Bell, Settings, LogOut, ChevronDown } from 'lucide-react'

const AppShell = ({ children, user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Navigation items based on role
  const navItems = [
    { label: 'Dashboard', path: user?.role === 'admin' ? '/admin' : '/grievances', icon: '📊', roles: ['admin', 'officer', 'user'] },
    { label: 'Submit Grievance', path: '/submit', icon: '📝', roles: ['admin', 'officer', 'user'] },
    { label: 'Grievances', path: '/grievances', icon: '📋', roles: ['admin', 'officer', 'user'] },
    { label: 'Petitions', path: '/petitions', icon: '✍️', roles: ['admin', 'officer', 'user'] },
    { label: 'Analytics', path: '/analytics', icon: '📈', roles: ['admin', 'officer'] },
    { label: 'Settings', path: '/settings', icon: '⚙️', roles: ['admin', 'officer', 'user'] },
  ]

  const visibleNavItems = navItems.filter(item => item.roles.includes(user?.role))

  const isActive = (path) => location.pathname === path

  return (
    <div className="flex h-screen bg-[#0F172A]">
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full bg-[#1E293B] border-r border-[#64748B] transition-all duration-300 z-40 ${
        sidebarOpen ? 'w-56' : 'w-20'
      }`}>
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-[#64748B]">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          {sidebarOpen && (
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-sm text-white">PulseHub</span>
              <span className="text-xs text-gray-500">Gov Portal</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {visibleNavItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group ${
                isActive(item.path)
                  ? 'bg-[#334155] border-l-3 border-teal-400 text-teal-400'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-[#334155]'
              }`}
              title={item.label}
            >
              <span className="text-xl flex-shrink-0 group-hover:scale-110 transition-transform">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-[#64748B] p-3 space-y-1">
          <button
            onClick={() => navigate('/settings')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-[#334155] transition-all"
            title="Settings"
          >
            <Settings size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Settings</span>}
          </button>
          
          <button
            onClick={() => {
              onLogout()
              navigate('/login')
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-all"
            title="Logout"
          >
            <LogOut size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </button>
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 bg-[#334155] border border-[#64748B] rounded-full p-1 hover:bg-[#475569] transition-all"
        >
          {sidebarOpen ? <X size={16} /> : <ChevronDown size={16} className="rotate-90" />}
        </button>
      </aside>

      {/* Main content */}
      <main className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-56' : 'ml-20'}`}>
        {/* Topbar */}
        <header className="h-16 bg-[#1E293B] border-b border-[#64748B] flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-[#334155] rounded-lg transition-colors lg:hidden"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Search bar */}
            <div className="hidden sm:flex flex-1 max-w-xs items-center gap-2 px-3 py-2 bg-[#334155] rounded-lg border border-[#64748B] hover:border-[#94A3B8] transition-colors">
              <Search size={16} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-transparent text-sm placeholder-gray-500 outline-none"
              />
              <span className="text-xs text-gray-600">⌘K</span>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-2 hover:bg-[#334155] rounded-lg transition-colors">
              <Bell size={20} className="text-gray-400" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            </button>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 hover:bg-[#334155] rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {user?.name?.[0] || 'U'}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-medium text-white truncate">{user?.name}</div>
                  <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
                </div>
                <ChevronDown size={16} className="text-gray-500" />
              </button>

              {/* Dropdown */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#111827] border border-[#1E2D45] rounded-lg shadow-lg z-50 animate-slideDown">
                  <div className="p-3 border-b border-[#1E2D45]">
                    <p className="text-sm font-semibold text-white">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded capitalize font-medium">
                      {user?.role}
                    </span>
                  </div>
                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => navigate('/settings')}
                      className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#1A2235] rounded transition-colors"
                    >
                      Settings
                    </button>
                    <button
                      onClick={() => {
                        onLogout()
                        setUserMenuOpen(false)
                        navigate('/login')
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-[#0A0F1E] to-[#111827]">
          <div className="p-6 max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}

export default AppShell
