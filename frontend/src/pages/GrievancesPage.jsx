/**
 * Grievances Full Data Table Page
 */

import React, { useState, useMemo } from 'react'
import {
  Search,
  Filter,
  MoreVertical,
  ArrowUpDown,
  Download,
  Trash2,
  Eye
} from 'lucide-react'
import { Badge } from '../components/DashboardComponents'

export const GrievancesPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    category: 'all'
  })
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' })
  const [selectedRows, setSelectedRows] = useState([])

  // Full grievances data
  const allGrievances = [
    { id: 'GR-2024-001', citizen: 'John Doe', citizen_contact: 'john@example.com', category: 'Water Supply', status: 'In Progress', priority: 'High', date: '2024-01-15', sla_remaining: '4h 22m', sentiment: 'Urgent', ml_confidence: 94 },
    { id: 'GR-2024-002', citizen: 'Jane Smith', citizen_contact: 'jane@example.com', category: 'Electricity', status: 'Pending', priority: 'Medium', date: '2024-01-15', sla_remaining: '18h 45m', sentiment: 'Neutral', ml_confidence: 87 },
    { id: 'GR-2024-003', citizen: 'Bob Johnson', citizen_contact: 'bob@example.com', category: 'Road Repair', status: 'Resolved', priority: 'Low', date: '2024-01-14', sla_remaining: '✓ Completed', sentiment: 'Calm', ml_confidence: 91 },
    { id: 'GR-2024-004', citizen: 'Alice Brown', citizen_contact: 'alice@example.com', category: 'Sanitation', status: 'In Progress', priority: 'High', date: '2024-01-14', sla_remaining: '2h 18m', sentiment: 'Angry', ml_confidence: 88 },
    { id: 'GR-2024-005', citizen: 'Charlie Wilson', citizen_contact: 'charlie@example.com', category: 'Healthcare', status: 'Pending', priority: 'Medium', date: '2024-01-13', sla_remaining: '12h 36m', sentiment: 'Urgent', ml_confidence: 85 },
    { id: 'GR-2024-006', citizen: 'Diana Prince', citizen_contact: 'diana@example.com', category: 'Water Supply', status: 'Pending', priority: 'High', date: '2024-01-13', sla_remaining: '8h 15m', sentiment: 'Urgent', ml_confidence: 92 },
    { id: 'GR-2024-007', citizen: 'Eve Anderson', citizen_contact: 'eve@example.com', category: 'Electricity', status: 'In Progress', priority: 'Low', date: '2024-01-12', sla_remaining: '6d 3h', sentiment: 'Calm', ml_confidence: 83 },
    { id: 'GR-2024-008', citizen: 'Frank Miller', citizen_contact: 'frank@example.com', category: 'Road Repair', status: 'Resolved', priority: 'Medium', date: '2024-01-12', sla_remaining: '✓ Completed', sentiment: 'Neutral', ml_confidence: 89 },
    { id: 'GR-2024-009', citizen: 'Grace Lee', citizen_contact: 'grace@example.com', category: 'Healthcare', status: 'Pending', priority: 'High', date: '2024-01-11', sla_remaining: '3h 42m', sentiment: 'Angry', ml_confidence: 86 },
    { id: 'GR-2024-010', citizen: 'Henry Taylor', citizen_contact: 'henry@example.com', category: 'Sanitation', status: 'In Progress', priority: 'Medium', date: '2024-01-11', sla_remaining: '1d 4h', sentiment: 'Neutral', ml_confidence: 90 }
  ]

  // Filter and search
  const filteredGrievances = useMemo(() => {
    return allGrievances.filter(g => {
      const matchesSearch = g.citizen.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.category.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = filters.status === 'all' || g.status === filters.status
      const matchesPriority = filters.priority === 'all' || g.priority === filters.priority
      const matchesCategory = filters.category === 'all' || g.category === filters.category

      return matchesSearch && matchesStatus && matchesPriority && matchesCategory
    })
  }, [searchTerm, filters])

  // Sort
  const sortedGrievances = useMemo(() => {
    const sorted = [...filteredGrievances]
    sorted.sort((a, b) => {
      const aVal = a[sortConfig.key]
      const bVal = b[sortConfig.key]

      if (typeof aVal === 'string') {
        return sortConfig.direction === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      }

      return sortConfig.direction === 'asc'
        ? aVal - bVal
        : bVal - aVal
    })
    return sorted
  }, [filteredGrievances, sortConfig])

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    })
  }

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(sortedGrievances.map(g => g.id))
    } else {
      setSelectedRows([])
    }
  }

  const toggleRowSelect = (id) => {
    setSelectedRows(prev =>
      prev.includes(id)
        ? prev.filter(r => r !== id)
        : [...prev, id]
    )
  }

  const getStatusBg = (status) => {
    if (status === 'Pending') return 'bg-blue-500/10 text-blue-300'
    if (status === 'In Progress') return 'bg-amber-500/10 text-amber-300'
    return 'bg-green-500/10 text-green-300'
  }

  const getPriorityColor = (priority) => {
    if (priority === 'High') return 'text-red-400'
    if (priority === 'Medium') return 'text-amber-400'
    return 'text-green-400'
  }

  const categories = ['Water Supply', 'Electricity', 'Road Repair', 'Healthcare', 'Sanitation']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#E6EDF3]">Grievances</h1>
          <p className="text-[#7D8590] text-sm mt-1">Manage all registered grievances</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1C2333] border border-[#2A3444] rounded-lg text-[#E6EDF3] hover:bg-[#161B22] transition-colors text-sm font-medium">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-3 text-[#7D8590]" />
          <input
            type="text"
            placeholder="Search by ID, citizen name, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg pl-10 pr-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs uppercase text-[#7D8590] font-semibold">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full mt-1 bg-[#0D1117] border border-[#2A3444] rounded-lg px-3 py-2 text-[#E6EDF3] focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div>
            <label className="text-xs uppercase text-[#7D8590] font-semibold">Priority</label>
            <select
              value={filters.priority}
              onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
              className="w-full mt-1 bg-[#0D1117] border border-[#2A3444] rounded-lg px-3 py-2 text-[#E6EDF3] focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="all">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div>
            <label className="text-xs uppercase text-[#7D8590] font-semibold">Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="w-full mt-1 bg-[#0D1117] border border-[#2A3444] rounded-lg px-3 py-2 text-[#E6EDF3] focus:outline-none focus:border-[#F59E0B]"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#161B22] border border-[#2A3444] rounded-lg overflow-hidden">
        {/* Bulk Actions */}
        {selectedRows.length > 0 && (
          <div className="bg-[#0D1117] border-b border-[#2A3444] p-3 flex items-center justify-between">
            <span className="text-sm text-[#E6EDF3]">{selectedRows.length} items selected</span>
            <div className="flex items-center gap-2">
              <button className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0D1117]">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === sortedGrievances.length && sortedGrievances.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded bg-[#2A3444] border-[#3A4454]"
                  />
                </th>
                <th
                  className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider cursor-pointer hover:text-[#E6EDF3]"
                  onClick={() => handleSort('id')}
                >
                  <div className="flex items-center gap-2">
                    ID
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Citizen</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Category</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Priority</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">SLA</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">ML Score</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A3444]">
              {sortedGrievances.map((grievance) => (
                <tr
                  key={grievance.id}
                  className={`hover:bg-[#1C2333] transition-colors ${
                    selectedRows.includes(grievance.id) ? 'bg-[#1C2333]' : ''
                  }`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(grievance.id)}
                      onChange={() => toggleRowSelect(grievance.id)}
                      className="w-4 h-4 rounded bg-[#2A3444] border-[#3A4454]"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm font-mono text-[#F59E0B]">{grievance.id}</td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-[#E6EDF3]">{grievance.citizen}</div>
                    <div className="text-xs text-[#7D8590]">{grievance.citizen_contact}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge text={grievance.category} variant="category" />
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBg(grievance.status)}`}>
                      {grievance.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-bold text-sm ${getPriorityColor(grievance.priority)}`}>
                      {grievance.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#7D8590]">{grievance.sla_remaining}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#2A3444] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#10B981] via-[#F59E0B] to-[#10B981]"
                          style={{ width: `${grievance.ml_confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#7D8590]">{grievance.ml_confidence}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button className="p-2 text-[#7D8590] hover:text-[#E6EDF3] hover:bg-[#2A3444] rounded transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="bg-[#0D1117] border-t border-[#2A3444] px-4 py-3 flex items-center justify-between text-sm">
          <p className="text-[#7D8590]">
            Showing {sortedGrievances.length} of {allGrievances.length} grievances
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 bg-[#1C2333] border border-[#2A3444] rounded text-[#7D8590] hover:text-[#E6EDF3] text-sm">
              Previous
            </button>
            <button className="px-3 py-1 bg-[#1C2333] border border-[#2A3444] rounded text-[#7D8590] hover:text-[#E6EDF3] text-sm">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GrievancesPage
