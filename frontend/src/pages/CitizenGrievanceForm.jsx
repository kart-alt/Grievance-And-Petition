import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import { submitGrievance, mlPredict } from '../api'

export default function CitizenGrievanceForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other',
    department: '',
    location: ''
  })
  const [mlPredictions, setMlPredictions] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const categories = [
    'Infrastructure',
    'Water & Sanitation',
    'Public Safety',
    'Healthcare',
    'Education',
    'Transportation',
    'Other'
  ]

  const departments = [
    'Public Works',
    'Health Department',
    'Police',
    'Education Board',
    'Water Authority',
    'Transportation'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleGetPredictions = async () => {
    if (!formData.description.trim()) {
      setError('Please enter a description first')
      return
    }

    setLoading(true)
    try {
      const predictions = await mlPredict({
        text: formData.description,
        category: formData.category
      })
      setMlPredictions(predictions)
    } catch (err) {
      setError('Failed to get AI predictions: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Please fill in all required fields')
      return
    }

    setLoading(true)
    try {
      const grievance = await submitGrievance({
        ...formData,
        priority: mlPredictions?.priority || 'medium',
        sentiment: mlPredictions?.sentiment || 'neutral',
        category: formData.category
      })
      
      setSuccess('Grievance submitted successfully!')
      setTimeout(() => {
        navigate('/citizen-dashboard')
      }, 2000)
    } catch (err) {
      setError('Failed to submit grievance: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3]">
      {/* Header */}
      <header className="bg-[#161B22] border-b border-[#2A3444] sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/citizen-dashboard')}
              className="p-2 hover:bg-[#2A3444] rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold">File a New Grievance</h1>
              <p className="text-xs text-[#7D8590]">Describe your issue and we'll help resolve it</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Alerts */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <p className="text-green-400 text-sm">{success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
            <label className="block text-sm font-semibold mb-3 text-[#E6EDF3]">
              Grievance Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Brief title of your grievance"
              className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-4 py-3 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Description */}
          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
            <label className="block text-sm font-semibold mb-3 text-[#E6EDF3]">
              Detailed Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your issue in detail..."
              rows="6"
              className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-4 py-3 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B] resize-none"
            />
          </div>

          {/* Get Predictions */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleGetPredictions}
              disabled={loading}
              className="px-6 py-2 bg-[#3B82F6]/20 border border-[#3B82F6]/50 hover:bg-[#3B82F6]/30 text-[#3B82F6] rounded-lg font-semibold transition-colors disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : '✨ Get AI Insights'}
            </button>
          </div>

          {/* AI Predictions */}
          {mlPredictions && (
            <div className="bg-gradient-to-r from-[#F59E0B]/10 to-[#3B82F6]/10 border border-[#F59E0B]/30 rounded-lg p-6">
              <p className="text-sm font-semibold text-[#F59E0B] mb-4">AI-Powered Analysis:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-[#7D8590] text-xs">Predicted Priority</p>
                  <p className="font-bold text-[#E6EDF3] capitalize">{mlPredictions.priority}</p>
                </div>
                <div>
                  <p className="text-[#7D8590] text-xs">Sentiment</p>
                  <p className="font-bold text-[#E6EDF3] capitalize">{mlPredictions.sentiment}</p>
                </div>
                <div>
                  <p className="text-[#7D8590] text-xs">Category</p>
                  <p className="font-bold text-[#E6EDF3] capitalize">{mlPredictions.category}</p>
                </div>
              </div>
            </div>
          )}

          {/* Category */}
          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
            <label className="block text-sm font-semibold mb-3 text-[#E6EDF3]">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-4 py-3 text-[#E6EDF3] focus:outline-none focus:border-[#F59E0B]"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Department */}
          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
            <label className="block text-sm font-semibold mb-3 text-[#E6EDF3]">
              Department *
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-4 py-3 text-[#E6EDF3] focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="">Select a department</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
            <label className="block text-sm font-semibold mb-3 text-[#E6EDF3]">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Where did this issue occur?"
              className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-4 py-3 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => navigate('/citizen-dashboard')}
              className="px-6 py-3 bg-[#1C2333] hover:bg-[#2A3444] text-[#7D8590] rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] hover:opacity-90 text-[#0D1117] rounded-lg font-semibold transition-opacity disabled:opacity-50"
            >
              <Send size={18} />
              {loading ? 'Submitting...' : 'Submit Grievance'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
