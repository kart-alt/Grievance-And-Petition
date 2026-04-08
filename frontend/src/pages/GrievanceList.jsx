import { useState, useEffect } from 'react'
import { listGrievances } from '../api'
import {
  FilterPanel,
  SkeletonLoader,
  EmptyState,
  StatusBadge,
  Badge,
  GrievanceTimeline,
  Button
} from '../components'
import { ChevronDown } from 'lucide-react'

export default function GrievanceList() {
  const [grievances, setGrievances] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    priority: ''
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [expandedId, setExpandedId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [pagination, setPagination] = useState({ total: 0, pages: 1, page: 1 })

  const categories = ['Infrastructure', 'Water & Sanitation', 'Public Safety', 'Healthcare', 'Education', 'Transportation', 'Other']
  const priorities = ['low', 'medium', 'high']

  useEffect(() => {
    loadGrievances()
  }, [filters, currentPage, searchQuery])

  const loadGrievances = async () => {
    try {
      setLoading(true)
      const params = {
        page: currentPage,
        limit: 8
      }

      if (filters.status) params.status = filters.status
      if (filters.category) params.category = filters.category
      if (filters.priority) params.priority = filters.priority
      if (searchQuery) params.search = searchQuery

      const result = await listGrievances(params)
      const data = result.grievances || result || []

      // Map database fields to UI fields
      const mapped = data.map(g => ({
        id: g._id || g.id,
        title: g.title,
        description: g.description,
        fullDescription: g.description,
        category: g.category || 'Other',
        department: g.department || 'General',
        status: g.status || 'Submitted',
        priority: g.priority_score || 50,
        assignedTo: g.assigned_to || 'Unassigned',
        createdAt: new Date(g.created_at).toLocaleDateString(),
        reviewedAt: g.reviewed_at ? new Date(g.reviewed_at).toLocaleDateString() : null,
        inProgressAt: g.in_progress_at ? new Date(g.in_progress_at).toLocaleDateString() : null,
        resolvedAt: g.resolved_at ? new Date(g.resolved_at).toLocaleDateString() : null,
        notes: g.notes || ''
      }))

      setGrievances(mapped)
      setPagination({
        total: result.total || data.length,
        pages: result.pages || 1,
        page: currentPage
      })
    } catch (error) {
      console.error('Error fetching grievances:', error)
    } finally {
      setLoading(false)
    }
  }

  // Apply filters and search
  const filtered = grievances.filter(g => {
    if (filters.status && g.status !== filters.status) return false
    if (filters.category && g.category !== filters.category) return false
    if (filters.priority && g.priority < (filters.priority === 'high' ? 75 : filters.priority === 'medium' ? 50 : 0)) return false
    if (searchQuery && !g.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  // Timeline data for expanded view
  const getTimeline = (grievance) => [
    { icon: '📤', label: 'Submitted', timestamp: grievance.createdAt, content: 'Your grievance was submitted' },
    { icon: '👀', label: 'Under Review', timestamp: grievance.reviewedAt || '→', content: grievance.status !== 'Submitted' ? 'Officer assigned for review' : 'Pending review' },
    { icon: '⏳', label: 'In Progress', timestamp: grievance.inProgressAt || '→', content: grievance.status === 'In Progress' ? grievance.notes : 'Awaiting action' },
    { icon: '✅', label: 'Resolved', timestamp: grievance.resolvedAt || '→', content: grievance.status === 'Resolved' ? 'Resolution provided' : 'Pending resolution' },
  ]

  const getPriorityLabel = (value) => {
    if (value >= 75) return 'High'
    if (value >= 50) return 'Medium'
    return 'Low'
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar Filters */}
      <div className="lg:sticky lg:top-20 h-fit">
        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
          categories={categories}
          departments={['General', 'Public Works', 'Health', 'Education', 'Safety']}
        />
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">My Grievances</h1>
          <p className="text-gray-400 text-sm">Track your submitted grievances and their status</p>
        </div>

        {/* Search bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search by title..."
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            className="w-full px-4 py-2.5 bg-[#334155] border border-[#64748B] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30 text-sm"
          />
          <span className="absolute right-3 top-2.5 text-gray-600">🔍</span>
        </div>

        {/* Results info */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Showing <span className="text-teal-400 font-medium">{Math.min(filtered.length, 8)}</span> of <span className="text-teal-400 font-medium">{filtered.length}</span> grievances
          </p>
        </div>

        {/* Grievances list */}
        {loading ? (
          <SkeletonLoader count={4} type="card" />
        ) : filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.slice(0, 8).map(grievance => (
              <div key={grievance.id}>
                <div
                  className="bg-[#1E293B] border border-[#64748B] rounded-lg p-4 hover:border-[#94A3B8] transition-all cursor-pointer hover:shadow-lg group"
                  onClick={() => setExpandedId(expandedId === grievance.id ? null : grievance.id)}
                >
                  <div className="flex items-start gap-4">
                    {/* Priority indicator */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[#334155] border border-[#64748B] flex items-center justify-center font-bold text-lg"
                      style={{
                        color: grievance.priority >= 75 ? '#EF4444' : grievance.priority >= 50 ? '#14B8A6' : grievance.priority >= 25 ? '#10B981' : '#10B981'
                      }}>
                      {grievance.priority}%
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-white group-hover:text-teal-400 transition-colors truncate">
                        {grievance.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{grievance.description}</p>

                      <div className="flex items-center gap-2 flex-wrap mt-3">
                        <StatusBadge status={grievance.status} />
                        <Badge variant="info">{grievance.category}</Badge>
                        <Badge variant="default">{grievance.department}</Badge>
                        <span className="text-xs text-gray-600 ml-auto">{grievance.createdAt}</span>
                      </div>
                    </div>

                    {/* Expand chevron */}
                    <ChevronDown
                      size={18}
                      className={`text-gray-600 transition-transform flex-shrink-0 ${expandedId === grievance.id ? 'rotate-180' : ''}`}
                    />
                  </div>
                </div>

                {/* Expanded content */}
                {expandedId === grievance.id && (
                  <div className="bg-[#1A2B3C] border border-[#64748B] border-t-0 rounded-b-lg p-4 space-y-4 animate-in fade-in slide-in-from-top-1">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-400 mb-2">Full Details</h4>
                      <p className="text-sm text-gray-300">{grievance.fullDescription}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="bg-[#1A2235] rounded-lg p-3">
                        <p className="text-gray-600 mb-1">Assigned To</p>
                        <p className="text-white font-medium">{grievance.assignedTo}</p>
                      </div>
                      <div className="bg-[#1A2235] rounded-lg p-3">
                        <p className="text-gray-600 mb-1">Priority</p>
                        <p className="text-white font-medium">{getPriorityLabel(grievance.priority)}</p>
                      </div>
                    </div>

                    {grievance.notes && (
                      <div className="bg-[#1A2235] rounded-lg p-3">
                        <p className="text-xs font-semibold text-gray-400 mb-2">Officer Notes</p>
                        <p className="text-xs text-gray-300">{grievance.notes}</p>
                      </div>
                    )}

                    {/* Timeline */}
                    <div className="pt-4 border-t border-[#64748B]">
                      <GrievanceTimeline timeline={getTimeline(grievance)} />
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2 pt-4">
                      <Button variant="secondary" size="sm" className="flex-1">
                        View Details
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1">
                        Share
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon="📭"
            title="No grievances found"
            description={searchQuery ? 'Try adjusting your search query' : 'Try adjusting your filters or submit a new grievance'}
          />
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-[#64748B]">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              ← Previous
            </Button>
            <span className="text-sm text-gray-500">
              Page <span className="text-teal-400 font-medium">{currentPage}</span> of <span className="text-teal-400 font-medium">{pagination.pages}</span>
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentPage(Math.min(pagination.pages, currentPage + 1))}
              disabled={currentPage === pagination.pages}
            >
              Next →
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
