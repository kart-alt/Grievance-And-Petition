/**
 * Officer Inbox - 3-Panel Layout
 */

import React, { useState } from 'react'
import {
  Archive,
  Trash2,
  Reply,
  Flag,
  Clock,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  MessageSquare
} from 'lucide-react'
import { Badge } from '../components/DashboardComponents'

export const OfficerInboxPage = () => {
  const [selectedGrievance, setSelectedGrievance] = useState(null)
  const [notes, setNotes] = useState('')

  // Inbox items
  const grievances = [
    {
      id: 'GR-2024-001',
      citizen: 'John Doe',
      category: 'Water Supply',
      status: 'In Progress',
      priority: 'High',
      date: '2024-01-15',
      preview: 'Water supply has been cut off for 3 days...',
      sentiment: 'Angry',
      assigned_to_me: true,
      unread: true
    },
    {
      id: 'GR-2024-002',
      citizen: 'Jane Smith',
      category: 'Electricity',
      status: 'Pending',
      priority: 'Medium',
      date: '2024-01-15',
      preview: 'Frequent power cuts in my area...',
      sentiment: 'Neutral',
      assigned_to_me: true,
      unread: false
    },
    {
      id: 'GR-2024-004',
      citizen: 'Alice Brown',
      category: 'Sanitation',
      status: 'In Progress',
      priority: 'High',
      date: '2024-01-14',
      preview: 'Garbage is not being collected regularly...',
      sentiment: 'Angry',
      assigned_to_me: true,
      unread: false
    },
    {
      id: 'GR-2024-005',
      citizen: 'Charlie Wilson',
      category: 'Healthcare',
      status: 'Pending',
      priority: 'Medium',
      date: '2024-01-13',
      preview: 'Health center staff is incomplete...',
      sentiment: 'Urgent',
      assigned_to_me: false,
      unread: false
    },
    {
      id: 'GR-2024-006',
      citizen: 'Diana Prince',
      category: 'Water Supply',
      status: 'Pending',
      priority: 'High',
      date: '2024-01-13',
      preview: 'Water contains impurities and bad smell...',
      sentiment: 'Urgent',
      assigned_to_me: true,
      unread: true
    }
  ]

  const selected = selectedGrievance ? grievances.find(g => g.id === selectedGrievance) : grievances[0]

  const getStatusColor = (status) => {
    if (status === 'Pending') return 'bg-blue-500/10 text-blue-300'
    if (status === 'In Progress') return 'bg-amber-500/10 text-amber-300'
    return 'bg-green-500/10 text-green-300'
  }

  const getPriorityColor = (priority) => {
    if (priority === 'High') return 'text-red-400 bg-red-500/10'
    if (priority === 'Medium') return 'text-amber-400 bg-amber-500/10'
    return 'text-green-400 bg-green-500/10'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#E6EDF3]">Officer Inbox</h1>
        <p className="text-[#7D8590] text-sm mt-1">Manage grievances assigned to you</p>
      </div>

      {/* 3-Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Left Panel: Grievance List */}
        <div className="lg:col-span-1 bg-[#161B22] border border-[#2A3444] rounded-lg overflow-hidden flex flex-col">
          {/* List Header */}
          <div className="p-4 border-b border-[#2A3444]">
            <h2 className="font-bold text-[#E6EDF3] text-sm">My Grievances</h2>
            <p className="text-xs text-[#7D8590] mt-1">{grievances.filter(g => g.assigned_to_me).length} active</p>
          </div>

          {/* List Items */}
          <div className="flex-1 overflow-y-auto space-y-1 p-2">
            {grievances.map((grievance) => (
              <button
                key={grievance.id}
                onClick={() => setSelectedGrievance(grievance.id)}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  (selectedGrievance || grievances[0].id) === grievance.id
                    ? 'bg-[#1C2333] border border-[#F59E0B]'
                    : 'hover:bg-[#1C2333]'
                } ${grievance.unread ? 'border-l-2 border-l-[#F59E0B]' : ''}`}
              >
                <div className="flex items-start gap-2">
                  {grievance.unread && <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-1.5 flex-shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-bold text-[#F59E0B]">{grievance.id}</span>
                      <Badge text={grievance.priority} variant={grievance.priority === 'High' ? 'escalated' : grievance.priority === 'Medium' ? 'review' : 'submitted'} />
                    </div>
                    <p className="text-xs font-semibold text-[#E6EDF3]">{grievance.citizen}</p>
                    <p className="text-xs text-[#7D8590] truncate">{grievance.preview}</p>
                    <p className="text-xs text-[#7D8590] mt-1">{grievance.date}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Middle Panel: Grievance Details */}
        {selected && (
          <div className="lg:col-span-1 bg-[#161B22] border border-[#2A3444] rounded-lg overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-[#2A3444]">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-[#7D8590] font-semibold">GRIEVANCE ID</p>
                  <p className="text-lg font-bold text-[#F59E0B]">{selected.id}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(selected.status)}`}>
                  {selected.status}
                </span>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-xs text-[#7D8590]">CITIZEN</p>
                  <p className="text-[#E6EDF3] font-semibold text-sm">{selected.citizen}</p>
                </div>
                <div className="flex gap-2">
                  <Badge text={selected.category} variant="category" />
                  <Badge text={selected.sentiment} variant="submitted" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div>
                <p className="text-xs text-[#7D8590] font-semibold mb-2">DESCRIPTION</p>
                <p className="text-[#E6EDF3] text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet. The water supply has been cut off for 3 consecutive days in our area. This is causing severe hardship to residents. We request immediate action to restore water supply.
                </p>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                <p className="text-xs text-[#7D8590] font-semibold mb-1">ML INSIGHTS</p>
                <p className="text-sm text-blue-300">
                  <strong>Category Match:</strong> 94% confidence - Water Supply<br />
                  <strong>Sentiment:</strong> Angry tone detected<br />
                  <strong>Urgency:</strong> High - SLA breach risk
                </p>
              </div>

              <div>
                <p className="text-xs text-[#7D8590] font-semibold mb-2">TIMELINE</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#10B981] mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-[#E6EDF3]">Submitted</p>
                      <p className="text-xs text-[#7D8590]">2024-01-15 10:30 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-[#E6EDF3]">Assigned to You</p>
                      <p className="text-xs text-[#7D8590]">2024-01-15 11:15 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#3B82F6] mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-[#E6EDF3]">In Progress</p>
                      <p className="text-xs text-[#7D8590]">2024-01-15 2:45 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Right Panel: Actions & Notes */}
        {selected && (
          <div className="lg:col-span-1 bg-[#161B22] border border-[#2A3444] rounded-lg overflow-hidden flex flex-col">
            {/* Actions */}
            <div className="p-4 border-b border-[#2A3444]">
              <p className="text-xs text-[#7D8590] font-semibold mb-3">ACTIONS</p>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-[#0D1117] hover:bg-[#1C2333] border border-[#2A3444] rounded-lg text-[#E6EDF3] text-sm font-medium transition-colors">
                  <Reply size={14} />
                  Send Reply
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-[#0D1117] hover:bg-[#1C2333] border border-[#2A3444] rounded-lg text-[#E6EDF3] text-sm font-medium transition-colors">
                  <CheckCircle size={14} />
                  Mark Resolved
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-[#0D1117] hover:bg-[#1C2333] border border-[#2A3444] rounded-lg text-[#E6EDF3] text-sm font-medium transition-colors">
                  <Flag size={14} />
                  Escalate
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg text-red-300 text-sm font-medium transition-colors">
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>

            {/* Notes */}
            <div className="flex-1 flex flex-col p-4 border-b border-[#2A3444]">
              <p className="text-xs text-[#7D8590] font-semibold mb-2">INTERNAL NOTES</p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes for your team..."
                className="flex-1 w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-3 py-2 text-sm text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B] resize-none"
              />
            </div>

            {/* SLA Info */}
            <div className="p-4 bg-red-500/5 border-t border-[#2A3444]">
              <div className="flex items-start gap-2">
                <Clock size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-red-300 font-semibold">SLA ALERT</p>
                  <p className="text-xs text-red-300">4h 22m remaining</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OfficerInboxPage
