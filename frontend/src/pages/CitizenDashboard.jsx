import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, Plus, Search, Clock, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { listGrievances, listPetitions } from '../api'

export default function CitizenDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [myGrievances, setMyGrievances] = useState([])
  const [myPetitions, setMyPetitions] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('grievances')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }

    const loadData = async () => {
      try {
        const grievances = await listGrievances()
        const petitions = await listPetitions()
        setMyGrievances(grievances.filter(g => g.userId === JSON.parse(userData)._id))
        setMyPetitions(petitions.filter(p => p.signedBy?.includes(JSON.parse(userData)._id)))
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Submitted':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
      case 'Under Review':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20'
      case 'In Progress':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20'
      case 'Resolved':
        return 'bg-green-500/10 text-green-400 border-green-500/20'
      default:
        return 'bg-[#2A3444]/50 text-[#7D8590] border-[#2A3444]'
    }
  }

  const getSentimentEmoji = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return '😊'
      case 'negative':
        return '☹️'
      case 'very_negative':
        return '😡'
      case 'neutral':
        return '😐'
      default:
        return '📝'
    }
  }

  const stats = [
    {
      label: 'Total Grievances',
      value: myGrievances.length,
      icon: AlertCircle,
      color: 'from-blue-600 to-blue-400'
    },
    {
      label: 'Resolved',
      value: myGrievances.filter(g => g.status === 'Resolved').length,
      icon: CheckCircle,
      color: 'from-green-600 to-green-400'
    },
    {
      label: 'In Progress',
      value: myGrievances.filter(g => g.status === 'In Progress' || g.status === 'Under Review').length,
      icon: Clock,
      color: 'from-amber-600 to-amber-400'
    },
    {
      label: 'Petitions Signed',
      value: myPetitions.length,
      icon: TrendingUp,
      color: 'from-purple-600 to-purple-400'
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D1117] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-[#F59E0B] border-t-[#3B82F6]"></div>
          <p className="mt-4 text-[#7D8590]">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3]">
      {/* Topbar */}
      <header className="bg-[#161B22] border-b border-[#2A3444] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#F59E0B] to-[#3B82F6] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">GA</span>
            </div>
            <div>
              <h1 className="text-lg font-bold">GrievanceAI</h1>
              <p className="text-xs text-[#7D8590]">Citizen Portal</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-[#7D8590]">Citizen</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={18} />
              <span className="text-sm hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6 hover:border-[#F59E0B]/20 transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[#7D8590] text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => navigate('/citizen-dashboard/file-grievance')}
            className="flex items-center gap-2 px-6 py-3 bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0D1117] rounded-lg font-semibold transition-colors"
          >
            <Plus size={20} />
            File New Grievance
          </button>
          <button
            onClick={() => navigate('/citizen-dashboard/petitions')}
            className="flex items-center gap-2 px-6 py-3 bg-[#3B82F6]/20 border border-[#3B82F6]/50 hover:bg-[#3B82F6]/30 text-[#3B82F6] rounded-lg font-semibold transition-colors"
          >
            <Plus size={20} />
            View Petitions
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-[#2A3444] mb-6">
          <button
            onClick={() => setActiveTab('grievances')}
            className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'grievances'
                ? 'border-[#F59E0B] text-[#F59E0B]'
                : 'border-transparent text-[#7D8590] hover:text-[#E6EDF3]'
            }`}
          >
            My Grievances ({myGrievances.length})
          </button>
          <button
            onClick={() => setActiveTab('petitions')}
            className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'petitions'
                ? 'border-[#F59E0B] text-[#F59E0B]'
                : 'border-transparent text-[#7D8590] hover:text-[#E6EDF3]'
            }`}
          >
            Signed Petitions ({myPetitions.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'grievances' ? (
          <div className="space-y-4">
            {myGrievances.length === 0 ? (
              <div className="text-center py-12 bg-[#161B22] border border-[#2A3444] rounded-lg">
                <p className="text-[#7D8590]">You haven't filed any grievances yet.</p>
                <button
                  onClick={() => navigate('/citizen-dashboard/file-grievance')}
                  className="mt-4 text-[#F59E0B] hover:text-[#FBBF24] font-semibold"
                >
                  File your first grievance →
                </button>
              </div>
            ) : (
              myGrievances.map((grievance) => (
                <div key={grievance._id} className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6 hover:border-[#F59E0B]/30 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold">{grievance.title}</h3>
                      <p className="text-sm text-[#7D8590] mt-1">{grievance.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(grievance.status)}`}>
                      {grievance.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs">
                    <div>
                      <p className="text-[#7D8590]">Category</p>
                      <p className="font-semibold text-[#E6EDF3]">{grievance.category}</p>
                    </div>
                    <div>
                      <p className="text-[#7D8590]">Priority</p>
                      <p className={`font-semibold ${
                        grievance.priority === 'high' ? 'text-red-400' :
                        grievance.priority === 'medium' ? 'text-amber-400' :
                        'text-green-400'
                      }`}>
                        {grievance.priority.charAt(0).toUpperCase() + grievance.priority.slice(1)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#7D8590]">Sentiment {getSentimentEmoji(grievance.sentiment)}</p>
                      <p className="font-semibold text-[#E6EDF3]">{grievance.sentiment}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {myPetitions.length === 0 ? (
              <div className="text-center py-12 bg-[#161B22] border border-[#2A3444] rounded-lg">
                <p className="text-[#7D8590]">You haven't signed any petitions yet.</p>
                <button
                  onClick={() => navigate('/petitions')}
                  className="mt-4 text-[#F59E0B] hover:text-[#FBBF24] font-semibold"
                >
                  Explore petitions →
                </button>
              </div>
            ) : (
              myPetitions.map((petition) => (
                <div key={petition._id} className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6 hover:border-[#3B82F6]/30 transition-all">
                  <h3 className="text-lg font-bold mb-2">{petition.title}</h3>
                  <p className="text-sm text-[#7D8590] mb-4">{petition.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#7D8590] mb-1">Progress</p>
                      <div className="w-48 h-2 bg-[#0D1117] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#3B82F6] to-[#F59E0B]"
                          style={{ width: `${(petition.signedBy?.length || 0) / petition.target_signatures * 100}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#E6EDF3]">
                      {petition.signedBy?.length || 0} / {petition.target_signatures}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
