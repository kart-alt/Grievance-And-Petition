/**
 * Petitions Dashboard Page
 */

import React, { useState } from 'react'
import { Users, TrendingUp, Clock, CheckCircle } from 'lucide-react'

export const PetitionsDashboard = () => {
  const [petitions] = useState([
    {
      id: 'PT-2024-001',
      title: 'Improve Water Quality in District',
      description: 'Citizens request immediate action to improve water quality and supply',
      signatures: 1240,
      target: 2000,
      category: 'Water Supply',
      status: 'Active',
      created: '2024-01-10'
    },
    {
      id: 'PT-2024-002',
      title: 'Street Lighting Extension',
      description: 'Petition for extending street lights to underserved areas',
      signatures: 856,
      target: 1000,
      category: 'Public Safety',
      status: 'Active',
      created: '2024-01-05'
    },
    {
      id: 'PT-2024-003',
      title: 'Healthcare Center Expansion',
      description: 'Request for expansion of primary health centers',
      signatures: 2150,
      target: 2000,
      category: 'Healthcare',
      status: 'Target Reached',
      created: '2023-12-20'
    }
  ])

  const stats = [
    { label: 'Total Petitions', value: '24', icon: Users },
    { label: 'Active Campaigns', value: '18', icon: TrendingUp },
    { label: 'Target Reached', value: '6', icon: CheckCircle },
    { label: 'Avg Duration', value: '32 days', icon: Clock }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#E6EDF3]">Petitions</h1>
        <p className="text-[#7D8590] text-sm mt-1">Manage citizen petitions and campaigns</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-[#161B22] border border-[#2A3444] rounded-lg p-4 hover:border-[#F59E0B] transition-colors">
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs uppercase text-[#7D8590] font-semibold">{stat.label}</span>
                <Icon size={16} className="text-[#F59E0B]" />
              </div>
              <div className="text-2xl font-bold text-[#E6EDF3]">{stat.value}</div>
            </div>
          )
        })}
      </div>

      {/* Petitions List */}
      <div className="bg-[#161B22] border border-[#2A3444] rounded-lg overflow-hidden">
        <div className="p-6 border-b border-[#2A3444]">
          <h2 className="text-lg font-bold text-[#E6EDF3]">Active Petitions</h2>
        </div>

        <div className="divide-y divide-[#2A3444]">
          {petitions.map((petition) => (
            <div key={petition.id} className="p-6 hover:bg-[#1C2333] transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-xs text-[#F59E0B] font-mono font-bold">{petition.id}</p>
                  <h3 className="text-lg font-bold text-[#E6EDF3] mt-1">{petition.title}</h3>
                  <p className="text-[#7D8590] text-sm mt-1">{petition.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-4 ${
                  petition.status === 'Target Reached'
                    ? 'bg-green-500/10 text-green-300'
                    : 'bg-amber-500/10 text-amber-300'
                }`}>
                  {petition.status}
                </span>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#7D8590]">Signatures</span>
                  <span className="text-sm font-bold text-[#E6EDF3]">{petition.signatures.toLocaleString()} / {petition.target.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-[#2A3444] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#F59E0B] to-[#10B981]"
                    style={{ width: `${(petition.signatures / petition.target) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PetitionsDashboard
