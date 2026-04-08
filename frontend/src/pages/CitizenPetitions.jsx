import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Heart, Users, TrendingUp } from 'lucide-react'
import { listPetitions } from '../api'

export default function CitizenPetitions() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [petitions, setPetitions] = useState([])
  const [signedPetitions, setSignedPetitions] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }

    const loadPetitions = async () => {
      try {
        const result = await listPetitions()
        const allPetitions = Array.isArray(result) ? result : result.petitions || []
        setPetitions(allPetitions)
        setSignedPetitions(allPetitions.filter(p => p.signedBy?.includes(JSON.parse(userData)?._id)))
      } catch (error) {
        console.error('Error loading petitions:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPetitions()
  }, [])

  const handleSign = (petitionId) => {
    if (!signedPetitions.find(p => p._id === petitionId)) {
      setPetitions(prev => prev.map(p => 
        p._id === petitionId 
          ? { ...p, signedBy: [...(p.signedBy || []), user._id], signatures: (p.signatures || 0) + 1 }
          : p
      ))
      setSignedPetitions(prev => [...prev, petitions.find(p => p._id === petitionId)])
    }
  }

  const filteredPetitions = petitions.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const displayPetitions = activeTab === 'signed' ? signedPetitions : filteredPetitions

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D1117] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-[#F59E0B] border-t-[#3B82F6]"></div>
          <p className="mt-4 text-[#7D8590]">Loading petitions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3]">
      {/* Header */}
      <header className="bg-[#161B22] border-b border-[#2A3444] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/citizen-dashboard')}
            className="p-2 hover:bg-[#2A3444] rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold">Active Petitions</h1>
            <p className="text-xs text-[#7D8590]">View and support community petitions</p>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search petitions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#161B22] border border-[#2A3444] rounded-lg px-4 py-3 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B]/20"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-[#2A3444] mb-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'all'
                ? 'border-[#F59E0B] text-[#F59E0B]'
                : 'border-transparent text-[#7D8590] hover:text-[#E6EDF3]'
            }`}
          >
            All Petitions ({filteredPetitions.length})
          </button>
          <button
            onClick={() => setActiveTab('signed')}
            className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'signed'
                ? 'border-[#F59E0B] text-[#F59E0B]'
                : 'border-transparent text-[#7D8590] hover:text-[#E6EDF3]'
            }`}
          >
            I've Signed ({signedPetitions.length})
          </button>
        </div>

        {/* Petitions Grid */}
        {displayPetitions.length === 0 ? (
          <div className="text-center py-12 bg-[#161B22] border border-[#2A3444] rounded-lg">
            <Heart size={48} className="mx-auto text-[#7D8590] mb-4 opacity-50" />
            <p className="text-[#7D8590]">
              {activeTab === 'signed' 
                ? 'You haven\'t signed any petitions yet. Find one to support!' 
                : 'No petitions match your search.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {displayPetitions.map((petition) => {
              const isSigned = signedPetitions.find(p => p._id === petition._id)
              const progressPercent = Math.min((petition.signatures || 0) / (petition.target || 1000) * 100, 100)
              
              return (
                <div
                  key={petition._id}
                  className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6 hover:border-[#F59E0B]/30 transition-all"
                >
                  {/* Title */}
                  <h3 className="text-lg font-bold mb-2">{petition.title}</h3>
                  
                  {/* Description */}
                  <p className="text-[#7D8590] text-sm mb-4">{petition.description}</p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold flex items-center gap-2">
                        <Users size={16} className="text-[#3B82F6]" />
                        {petition.signatures || 0} / {petition.target || 1000} signatures
                      </span>
                      <span className="text-xs text-[#7D8590]">{Math.round(progressPercent)}%</span>
                    </div>
                    <div className="w-full bg-[#0D1117] rounded-full h-2 overflow-hidden border border-[#2A3444]">
                      <div
                        className="bg-gradient-to-r from-[#F59E0B] to-[#3B82F6] h-full transition-all"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex gap-4 text-xs text-[#7D8590] mb-6">
                    <div className="flex items-center gap-1">
                      <TrendingUp size={14} />
                      Created {new Date(petition.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Sign Button */}
                  <button
                    onClick={() => handleSign(petition._id)}
                    disabled={isSigned}
                    className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                      isSigned
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#F59E0B] to-[#3B82F6] hover:opacity-90 text-white'
                    }`}
                  >
                    <Heart size={18} />
                    {isSigned ? 'Signed ✓' : 'Sign Petition'}
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
