import { useState, useEffect } from 'react'
import { listGrievances } from '../api'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalGrievances: 0,
    grievancesByStatus: {},
    averagePriority: '',
    unassignedCount: 0
  })
  const [grievances, setGrievances] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchStats = async () => {
    setLoading(true)
    try {
      const result = await listGrievances({ limit: 100 })
      const grievancesList = result.grievances || result || []

      const statusCounts = grievancesList.reduce((acc, g) => {
        acc[g.status] = (acc[g.status] || 0) + 1
        return acc
      }, {})

      const unassigned = grievancesList.filter(g => !g.assigned_to).length

      setStats({
        totalGrievances: result.total || 0,
        grievancesByStatus: statusCounts,
        unassignedCount: unassigned
      })

      setGrievances(grievancesList.slice(0, 10))
    } catch (err) {
      setError(err.message || 'Failed to load statistics')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  const StatCard = ({ title, value, color }) => (
    <div className={`card ${color}`}>
      <p className="text-gray-600 text-sm">{title}</p>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  )

  return (
    <div className="container-padding">
      <h1 className="mb-8">Admin Dashboard</h1>

      {error && <div className="alert-error mb-6">{error}</div>}

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              title="Total Grievances"
              value={stats.totalGrievances}
              color="bg-white"
            />
            <StatCard
              title="Unassigned"
              value={stats.unassignedCount}
              color="bg-red-50"
            />
            <StatCard
              title="In Progress"
              value={stats.grievancesByStatus['In Progress'] || 0}
              color="bg-yellow-50"
            />
            <StatCard
              title="Resolved"
              value={stats.grievancesByStatus['Resolved'] || 0}
              color="bg-green-50"
            />
          </div>

          {/* Status Distribution */}
          <div className="card mb-8">
            <h2 className="mb-6">Grievance Status Distribution</h2>
            <div className="space-y-3">
              {Object.entries(stats.grievancesByStatus).map(([status, count]) => (
                <div key={status}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{status}</span>
                    <span className="text-sm text-gray-600">{count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 bg-emerald-500 rounded-full"
                      style={{ width: `${(count / stats.totalGrievances) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Grievances */}
          <div className="card">
            <h2 className="mb-6">Recent Grievances</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Title</th>
                    <th className="text-left py-2">Status</th>
                    <th className="text-left py-2">Priority</th>
                    <th className="text-left py-2">Assigned To</th>
                    <th className="text-left py-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {grievances.map(g => (
                    <tr key={g._id} className="border-b hover:bg-gray-50">
                      <td className="py-3">{g.title.substring(0, 30)}...</td>
                      <td className="py-3">
                        <span className={`status-badge ${
                          g.status === 'Submitted' ? 'bg-emerald-100 text-emerald-800' :
                          g.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {g.status}
                        </span>
                      </td>
                      <td className="py-3 font-semibold">{g.priority}</td>
                      <td className="py-3">{g.assigned_to?.name || 'Unassigned'}</td>
                      <td className="py-3 text-gray-600">
                        {new Date(g.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
