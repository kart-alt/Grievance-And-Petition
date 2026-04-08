/**
 * Officers Management Page
 */

import React, { useState } from 'react'
import { Search, Filter, MoreVertical, Award, Clock, Star } from 'lucide-react'

export const OfficersPage = () => {
  const [officers] = useState([
    {
      id: 1,
      name: 'Rajesh Kumar',
      rank: 'Senior Officer',
      department: 'Water Supply',
      email: 'rajesh@gpms.local',
      phone: '+91 98765 43210',
      cases_resolved: 45,
      rating: 4.8,
      status: 'Active'
    },
    {
      id: 2,
      name: 'Sneha Mishra',
      rank: 'Officer',
      department: 'Electricity',
      email: 'sneha@gpms.local',
      phone: '+91 98765 43211',
      cases_resolved: 42,
      rating: 4.7,
      status: 'Active'
    },
    {
      id: 3,
      name: 'Arun Joshi',
      rank: 'Officer',
      department: 'Road Infrastructure',
      email: 'arun@gpms.local',
      phone: '+91 98765 43212',
      cases_resolved: 38,
      rating: 4.5,
      status: 'Active'
    },
    {
      id: 4,
      name: 'Priya Singh',
      rank: 'Junior Officer',
      department: 'Healthcare',
      email: 'priya@gpms.local',
      phone: '+91 98765 43213',
      cases_resolved: 28,
      rating: 4.4,
      status: 'Active'
    },
    {
      id: 5,
      name: 'Vikram Patel',
      rank: 'Junior Officer',
      department: 'Sanitation',
      email: 'vikram@gpms.local',
      phone: '+91 98765 43214',
      cases_resolved: 22,
      rating: 4.2,
      status: 'On Leave'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')

  const filteredOfficers = officers.filter(officer => {
    const matchesSearch = officer.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDept = departmentFilter === 'all' || officer.department === departmentFilter
    return matchesSearch && matchesDept
  })

  const departments = ['Water Supply', 'Electricity', 'Road Infrastructure', 'Healthcare', 'Sanitation']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#E6EDF3]">Officers Management</h1>
          <p className="text-[#7D8590] text-sm mt-1">Manage staff and track performance</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-4 space-y-3">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-3 text-[#7D8590]" />
          <input
            type="text"
            placeholder="Search officers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg pl-10 pr-4 py-2 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-4 py-2 text-[#E6EDF3] focus:outline-none focus:border-[#F59E0B]"
        >
          <option value="all">All Departments</option>
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      {/* Officers Table */}
      <div className="bg-[#161B22] border border-[#2A3444] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0D1117]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Officer</th>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Rank</th>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Cases Resolved</th>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A3444]">
              {filteredOfficers.map((officer) => (
                <tr key={officer.id} className="hover:bg-[#1C2333] transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-[#E6EDF3]">{officer.name}</div>
                    <div className="text-xs text-[#7D8590]">{officer.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#E6EDF3]">{officer.rank}</td>
                  <td className="px-6 py-4 text-sm text-[#7D8590]">{officer.department}</td>
                  <td className="px-6 py-4 text-sm text-[#7D8590]">{officer.phone}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Award size={14} className="text-[#F59E0B]" />
                      <span className="text-sm font-bold text-[#E6EDF3]">{officer.cases_resolved}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-bold text-[#F59E0B]">{officer.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                      officer.status === 'Active'
                        ? 'bg-green-500/10 text-green-300'
                        : 'bg-amber-500/10 text-amber-300'
                    }`}>
                      {officer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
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
        <div className="bg-[#0D1117] border-t border-[#2A3444] px-6 py-3 text-sm text-[#7D8590]">
          Showing {filteredOfficers.length} of {officers.length} officers
        </div>
      </div>
    </div>
  )
}

export default OfficersPage
