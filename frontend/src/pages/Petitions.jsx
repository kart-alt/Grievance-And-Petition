import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { listPetitions, createPetition, signPetition } from '../api'

export default function Petitions() {
  const [petitions, setPetitions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showSignModal, setShowSignModal] = useState(false)
  const [selectedPetition, setSelectedPetition] = useState(null)
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({ total: 0, pages: 1 })
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    category: 'Other',
    target_signatures: 1000,
    statement: ''
  })

  const [signData, setSignData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const canCreate = ['officer', 'admin'].includes(user.role)

  const fetchPetitions = async () => {
    setLoading(true)
    try {
      const result = await listPetitions({ page, limit: 10, sort: 'recent' })
      setPetitions(result.petitions || result || [])
      setPagination({ total: result.total || 0, pages: result.pages || 1 })
    } catch (err) {
      setError(err.message || 'Failed to load petitions')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPetitions()
  }, [page])

  const handleCreateSubmit = async (e) => {
    e.preventDefault()

    try {
      await createPetition(formData)
      setShowCreateModal(false)
      setFormData({ title: '', category: 'Other', target_signatures: 1000, statement: '' })
      setPage(1)
      fetchPetitions()
    } catch (err) {
      setError(err.message || 'Failed to create petition')
    }
  }

  const handleSignSubmit = async (e) => {
    e.preventDefault()

    try {
      await signPetition(selectedPetition._id, signData)
      setShowSignModal(false)
      setSignData({ name: '', email: '', message: '' })
      fetchPetitions()
    } catch (err) {
      setError(err.message || 'Failed to sign petition')
    }
  }

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500'
    if (percentage >= 50) return 'bg-emerald-500'
    if (percentage >= 25) return 'bg-emerald-500'
    return 'bg-teal-500'
  }

  return (
    <div className="container-padding">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1>Petitions</h1>
          <p className="text-gray-600 mt-2">Sign petitions and create campaigns</p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            Create Petition
          </button>
        )}
      </div>

      {error && <div className="alert-error mb-4">{error}</div>}

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-600">Loading petitions...</p>
        </div>
      ) : petitions.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-gray-600">No petitions found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {petitions.map(petition => (
              <div key={petition._id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{petition.title}</h3>
                    <p className="text-sm text-gray-600">
                      by {petition.user?.name}
                    </p>
                  </div>
                  <span className={`status-badge ${
                    petition.status === 'open' ? 'bg-green-100 text-green-800' :
                    petition.status === 'in-review' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {petition.status}
                  </span>
                </div>

                {petition.statement && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {petition.statement}
                  </p>
                )}

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">
                      {petition.current_signatures} of {petition.target_signatures} signatures
                    </span>
                    <span className="text-sm text-gray-600">
                      {petition.progress_percentage?.toFixed(0) || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${getProgressColor(petition.progress_percentage || 0)}`}
                      style={{ width: `${Math.min(petition.progress_percentage || 0, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {petition.tags && petition.tags.length > 0 && (
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {petition.tags.map(tag => (
                      <span key={tag} className="badge-blue text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedPetition(petition)
                      setShowSignModal(true)
                    }}
                    className="btn-primary flex-1 btn-sm"
                    disabled={petition.status !== 'open'}
                  >
                    Sign Petition
                  </button>
                  <button
                    onClick={() => navigate(`/petitions/${petition._id}`)}
                    className="btn-secondary flex-1 btn-sm"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {pagination.pages > 1 && (
            <div className="flex justify-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary disabled:opacity-50"
              >
                Previous
              </button>
              <span className="flex items-center px-4">
                Page {page} of {pagination.pages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                disabled={page === pagination.pages}
                className="btn-secondary disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Create Petition Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-md">
            <h2 className="mb-4">Create New Petition</h2>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Statement</label>
                <textarea
                  className="form-input resize-none"
                  rows="3"
                  value={formData.statement}
                  onChange={(e) => setFormData({ ...formData, statement: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Target Signatures</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.target_signatures}
                  onChange={(e) => setFormData({ ...formData, target_signatures: parseInt(e.target.value) })}
                  min="100"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option>Infrastructure</option>
                  <option>Public Safety</option>
                  <option>Healthcare</option>
                  <option>Education</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sign Petition Modal */}
      {showSignModal && selectedPetition && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-md">
            <h2 className="mb-4">Sign Petition</h2>
            <p className="text-sm text-gray-600 mb-4">{selectedPetition.title}</p>

            <form onSubmit={handleSignSubmit} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={signData.name}
                  onChange={(e) => setSignData({ ...signData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  className="form-input"
                  value={signData.email}
                  onChange={(e) => setSignData({ ...signData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message (Optional)</label>
                <textarea
                  className="form-input resize-none"
                  rows="3"
                  value={signData.message}
                  onChange={(e) => setSignData({ ...signData, message: e.target.value })}
                />
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">
                  Sign
                </button>
                <button
                  type="button"
                  onClick={() => setShowSignModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
