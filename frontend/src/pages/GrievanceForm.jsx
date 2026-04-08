import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { submitGrievance, mlPredict } from '../api'

export default function GrievanceForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other',
    department: '',
    location: { lat: '', lng: '' }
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
    if (name.startsWith('location.')) {
      const field = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        location: { ...prev.location, [field]: value }
      }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handlePreview = async () => {
    if (!formData.title || !formData.description) {
      setError('Title and description are required for ML preview')
      return
    }

    try {
      setError('')
      setLoading(true)
      const result = await mlPredict(`${formData.title} ${formData.description}`)
      setMlPredictions(result)
    } catch (err) {
      setError('Could not get ML preview')
      setMlPredictions(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title || !formData.description) {
      setError('Title and description are required')
      return
    }

    setLoading(true)
    setError('')

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        department: formData.department || undefined
      }

      // Add location if provided
      if (formData.location.lat && formData.location.lng) {
        payload.location = {
          lat: parseFloat(formData.location.lat),
          lng: parseFloat(formData.location.lng)
        }
      }

      await submitGrievance(payload)
      setSuccess('Grievance submitted successfully!')
      
      setTimeout(() => {
        navigate(`/grievances`)
      }, 1500)
    } catch (err) {
      setError(err.message || 'Failed to submit grievance')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      category: 'Other',
      department: '',
      location: { lat: '', lng: '' }
    })
    setMlPredictions(null)
    setError('')
    setSuccess('')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">File a New Grievance</h1>
        <p className="text-gray-400 mt-2">
          Describe your grievance in detail. Our system will use AI to categorize and route it appropriately.
        </p>
      </div>

      {error && <div className="bg-red-500/20 border border-red-500/30 text-red-400 p-4 rounded-lg mb-4">{error}</div>}
      {success && <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg mb-4">{success}</div>}

      <form onSubmit={handleSubmit} className="space-y-6 bg-[#1E293B] border border-[#64748B] rounded-lg p-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Grievance Title *</label>
          <input
            type="text"
            name="title"
            className="w-full px-4 py-2.5 bg-[#334155] border border-[#64748B] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30"
            placeholder="Brief description of your grievance"
            value={formData.title}
            onChange={handleInputChange}
            disabled={loading}
            required
            maxLength={100}
          />
          <p className="text-xs text-gray-500 mt-1">
            {formData.title.length}/100 characters
          </p>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Description *</label>
          <textarea
            name="description"
            className="w-full px-4 py-2.5 bg-[#334155] border border-[#64748B] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30 resize-none"
            placeholder="Provide detailed information about your grievance"
            rows="5"
            value={formData.description}
            onChange={handleInputChange}
            disabled={loading}
            required
            maxLength={2000}
          />
          <p className="text-xs text-gray-500 mt-1">
            {formData.description.length}/2000 characters
          </p>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Category</label>
          <select
            name="category"
            className="w-full px-4 py-2.5 bg-[#334155] border border-[#64748B] rounded-lg text-white focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30"
            value={formData.category}
            onChange={handleInputChange}
            disabled={loading}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            The system will suggest a category based on your description
          </p>
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Department (Optional)</label>
          <select
            name="department"
            className="w-full px-4 py-2.5 bg-[#334155] border border-[#64748B] rounded-lg text-white focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30"
            value={formData.department}
            onChange={handleInputChange}
            disabled={loading}
          >
            <option value="">Select a department...</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Latitude (Optional)</label>
            <input
              type="number"
              name="location.lat"
              className="w-full px-4 py-2.5 bg-[#334155] border border-[#64748B] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30"
              placeholder="e.g., 40.7128"
              value={formData.location.lat}
              onChange={handleInputChange}
              step="0.0001"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Longitude (Optional)</label>
            <input
              type="number"
              name="location.lng"
              className="w-full px-4 py-2.5 bg-[#334155] border border-[#64748B] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30"
              placeholder="e.g., -74.0060"
              value={formData.location.lng}
              onChange={handleInputChange}
              step="0.0001"
              disabled={loading}
            />
          </div>
        </div>

        {/* ML Preview Section */}
        <div className="border-t border-[#64748B] pt-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-white">AI Predictions Preview</h3>
            <button
              type="button"
              onClick={handlePreview}
              className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-lg disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Predicting...' : 'Preview'}
            </button>
          </div>

          {mlPredictions && (
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#334155] border border-emerald-500/30 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Category</p>
                <p className="text-lg font-bold text-emerald-400">
                  {mlPredictions.category?.predicted}
                </p>
                <p className="text-xs text-gray-500">
                  Confidence: {(mlPredictions.category?.confidence * 100).toFixed(1)}%
                </p>
              </div>

              <div className="bg-[#334155] border border-teal-500/30 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Priority</p>
                <p className="text-lg font-bold text-teal-400">
                  {mlPredictions.priority?.predicted}
                </p>
                <p className="text-xs text-gray-500">
                  Confidence: {(mlPredictions.priority?.confidence * 100).toFixed(1)}%
                </p>
              </div>

              {mlPredictions.department && (
                <div className="bg-[#334155] border border-blue-500/30 p-4 rounded-lg">
                  <p className="text-sm text-gray-400">Department</p>
                  <p className="text-lg font-bold text-blue-400">
                    {mlPredictions.department?.predicted}
                  </p>
                  <p className="text-xs text-gray-500">
                    Confidence: {(mlPredictions.department?.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              )}

              {mlPredictions.sentiment && (
                <div className="bg-[#334155] border border-purple-500/30 p-4 rounded-lg">
                  <p className="text-sm text-gray-400">Sentiment</p>
                  <p className="text-lg font-bold text-purple-400">
                    {mlPredictions.sentiment?.predicted}
                  </p>
                  <p className="text-xs text-gray-500">
                    Confidence: {(mlPredictions.sentiment?.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              )}
            </div>
          )}

          {!mlPredictions && (
            <p className="text-gray-600 text-sm">
              Click Preview to see AI-powered predictions for category, priority, and department.
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg font-medium hover:shadow-lg disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Grievance'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 px-4 py-2 bg-[#334155] border border-[#64748B] text-gray-300 rounded-lg font-medium hover:bg-[#475569]"
            disabled={loading}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}
