/**
 * Dashboard Layout - Fixed Sidebar + Topbar
 * Navy SaaS Theme
 */

import React, { useState } from 'react'
import { Menu, X, Settings, LogOut, Search, Home, FileText, Plus, BarChart3, Users, Grid3x3, Clock } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import NotificationPanel from '../components/NotificationPanel'

export const DashboardLayout = ({ children, user, onLogout }) => {
  const [sidebarOpen, setOpenSidebar] = useState(true)
  const location = useLocation()
  const navigate = useNavigate()
  
  // Sidebar items based on user role
  const getSidebarItems = () => {
    const allItems = [
      { icon: Home, label: 'Dashboard', href: '/dashboard', badge: null },
      { icon: Clock, label: 'Officer Inbox', href: '/dashboard/inbox', badge: null },
      { icon: FileText, label: 'Grievances', href: '/dashboard/grievances', badge: null },
      { icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics', badge: null },
      { icon: Grid3x3, label: 'Petitions', href: '/dashboard/petitions', badge: null },
      { icon: Users, label: 'Officers', href: '/dashboard/officers', badge: null }
    ]

    if (user?.role === 'Officer') {
      return [
        allItems[0], // Dashboard
        allItems[1], // Officer Inbox
        allItems[2], // Grievances
        allItems[3]  // Analytics
      ]
    }
    return allItems // Admin sees all (viewing only, no submit)
  }

  const sidebarItems = getSidebarItems()

  return (
    <div className="flex h-screen bg-[#0D1117]">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-[#161B22] border-r border-[#2A3444] z-40 transition-all ${
          sidebarOpen ? 'w-72' : 'w-0'
        } overflow-hidden lg:relative lg:w-72`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-[#2A3444] flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-[#F59E0B] to-[#3B82F6] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">GA</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-[#E6EDF3]">GrievanceAI</span>
              <span className="text-xs text-[#7D8590]">Dashboard</span>
            </div>
          </Link>
          <button
            onClick={() => setOpenSidebar(false)}
            className="lg:hidden text-[#7D8590] hover:text-[#E6EDF3]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
          {sidebarItems.map((item, idx) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link key={idx} to={item.href}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative group cursor-pointer ${
                  isActive
                    ? 'bg-[#1C2333] border-l-4 border-l-[#F59E0B]'
                    : 'text-[#7D8590] hover:text-[#E6EDF3] hover:bg-[#1C2333]'
                }`}>
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F59E0B] rounded-r" />}
                  <Icon size={18} className={isActive ? 'text-[#F59E0B]' : ''} />
                  <span className={`text-sm font-medium ${isActive ? 'text-[#E6EDF3] font-bold' : ''}`}>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-[#F59E0B] text-[#0D1117] text-xs font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
              </Link>
            )
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-[#2A3444] space-y-2">
          <button 
            onClick={() => navigate('/dashboard/settings')}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-[#7D8590] hover:text-[#E6EDF3] hover:bg-[#1C2333] transition-colors text-sm">
            <Settings size={16} />
            Settings
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors text-sm"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Topbar */}
        <header className="bg-[#161B22] border-b border-[#2A3444] h-14 flex items-center px-6 gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpenSidebar(true)}
            className="lg:hidden text-[#7D8590] hover:text-[#E6EDF3]"
          >
            <Menu size={20} />
          </button>

          {/* Search */}
          <div className="flex-1 hidden md:flex items-center">
            <div className="relative w-full max-w-xs">
              <Search size={16} className="absolute left-3 top-2.5 text-[#7D8590]" />
              <input
                type="text"
                placeholder="Search grievances, requests..."
                className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg pl-9 pr-3 py-2 text-sm text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 ml-auto">
            {/* Notifications */}
            <NotificationPanel />

            {/* User Avatar */}
            <div className="flex items-center gap-3 pl-4 border-l border-[#2A3444]">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-[#E6EDF3]">{user?.name || 'User'}</p>
                <p className="text-xs text-[#7D8590]">{user?.role || 'User'}</p>
              </div>
              <div className="w-8 h-8 bg-gradient-to-br from-[#F59E0B] to-[#3B82F6] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {(user?.name || 'U').substring(0, 2).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#0D1117]">
          <div className="p-6 max-w-7xl mx-auto">{children}</div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setOpenSidebar(false)}
        />
      )}
    </div>
  )
}

export default DashboardLayout
