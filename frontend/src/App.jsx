import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import CitizenDashboard from './pages/CitizenDashboard'
import GrievanceList from './pages/GrievanceList'
import GrievanceForm from './pages/GrievanceForm'
import Petitions from './pages/Petitions'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import TopBar from './components/TopBar'
import { DashboardLayout } from './layouts/DashboardLayout'
import { DashboardOverview } from './pages/DashboardOverview'
import { GrievancesPage } from './pages/GrievancesPage'
import { OfficerInboxPage } from './pages/OfficerInboxPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { PetitionsDashboard } from './pages/PetitionsDashboard'
import { OfficersPage } from './pages/OfficersPage'
import { SettingsPage } from './pages/SettingsPage'
import CitizenGrievanceForm from './pages/CitizenGrievanceForm'
import CitizenPetitions from './pages/CitizenPetitions'
import InboxPage from './pages/InboxPage'

export default function App(){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      setUser(JSON.parse(userData))
      // Token is automatically injected by api.js - no need to set headers
    }
    setLoading(false)

    // Listen for storage changes (login/logout from other tabs or components)
    const handleStorageChange = () => {
      const updatedToken = localStorage.getItem('token')
      const updatedUserData = localStorage.getItem('user')
      
      if (updatedToken && updatedUserData) {
        setUser(JSON.parse(updatedUserData))
      } else {
        setUser(null)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    
    // Also listen for custom storage updates within the same tab
    const handleCustomStorageEvent = (e) => {
      if (e.detail === 'userUpdated') {
        const updatedToken = localStorage.getItem('token')
        const updatedUserData = localStorage.getItem('user')
        
        if (updatedToken && updatedUserData) {
          setUser(JSON.parse(updatedUserData))
        } else {
          setUser(null)
        }
      }
    }

    window.addEventListener('customStorageUpdate', handleCustomStorageEvent)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('customStorageUpdate', handleCustomStorageEvent)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0D1117]">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-[#F59E0B] border-t-[#3B82F6]"></div>
          <p className="mt-4 text-[#7D8590]">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0D1117]">
      <Routes>
        {/* Main Login - routes based on role */}
        <Route path="/login" element={<Login />} />
        
        {/* Default - redirect to login or dashboard based on user */}
        <Route 
          path="/" 
          element={user ? <Navigate to={user.role === 'admin' || user.role === 'officer' ? '/dashboard' : '/citizen-dashboard'} /> : <Navigate to="/login" />} 
        />
        
        {/* GOVERNMENT/ADMIN DASHBOARD ROUTES */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout user={user} onLogout={handleLogout}>
                <Routes>
                  <Route path="/" element={<DashboardOverview />} />
                  <Route path="/grievances" element={<GrievancesPage />} />
                  <Route path="/inbox" element={<OfficerInboxPage />} />
                  <Route path="/notifications" element={<InboxPage />} />
                  <Route path="/analytics" element={<AnalyticsPage />} />
                  <Route path="/petitions" element={<PetitionsDashboard />} />
                  <Route path="/officers" element={<OfficersPage />} />
                  <Route path="/settings" element={<SettingsPage user={user} />} />
                  <Route path="/reports" element={
                    <div className="text-[#7D8590]">Reports (Coming Soon)</div>
                  } />
                </Routes>
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        
        {/* CITIZEN DASHBOARD */}
        <Route
          path="/citizen-dashboard"
          element={
            <ProtectedRoute>
              <CitizenDashboard />
            </ProtectedRoute>
          }
        />

        {/* CITIZEN FORMS - File Grievance & Sign Petitions */}
        <Route
          path="/citizen-dashboard/file-grievance"
          element={
            <ProtectedRoute>
              <CitizenGrievanceForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/citizen-dashboard/petitions"
          element={
            <ProtectedRoute>
              <CitizenPetitions />
            </ProtectedRoute>
          }
        />
        
        {/* LEGACY ROUTES (for backwards compatibility) */}
        <Route
          path="/grievances"
          element={<ProtectedRoute><GrievanceList /></ProtectedRoute>}
        />
        
        <Route
          path="/submit"
          element={<ProtectedRoute><GrievanceForm /></ProtectedRoute>}
        />
        
        <Route
          path="/petitions"
          element={<ProtectedRoute><Petitions /></ProtectedRoute>}
        />
        
        <Route
          path="/admin"
          element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}
        />
      </Routes>
    </div>
  )
}
