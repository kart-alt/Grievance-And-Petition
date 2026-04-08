/**
 * Dashboard Overview Page
 */

import React, { useState, useEffect } from 'react'
import {
  AlertCircle,
  Clock,
  CheckCircle,
  TrendingUp,
  AlertTriangle,
  Zap
} from 'lucide-react'
import { StatCard, MLInsightCard, Badge, OfficerRow } from '../components/DashboardComponents'

export const DashboardOverview = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  })

  const [topOfficers, setTopOfficers] = useState([
    { rank: 1, initials: 'RK', name: 'Rajesh Kumar', stats: '45 Resolved', score: 95, barColor: 'bg-green-500' },
    { rank: 2, initials: 'SM', name: 'Sneha Mishra', stats: '42 Resolved', score: 92, barColor: 'bg-green-500' },
    { rank: 3, initials: 'AJ', name: 'Arun Joshi', stats: '38 Resolved', score: 88, barColor: 'bg-blue-500' }
  ])

  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  // Load stats
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        total: 1284,
        pending: 342,
        inProgress: 456,
        resolved: 486
      })
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const mlInsights = [
    {
      icon: AlertTriangle,
      title: 'Critical Issues',
      description: '8 grievances require immediate attention',
      actionText: 'Review',
      iconColor: 'red'
    },
    {
      icon: TrendingUp,
      title: 'Performance Peak',
      description: 'Officers resolved 23% more issues this week',
      actionText: 'Details',
      iconColor: 'green'
    },
    {
      icon: Zap,
      title: 'ML Insight',
      description: 'Pattern detected: 78% category mismatch on healthcare',
      actionText: 'Analyze',
      iconColor: 'blue'
    },
    {
      icon: Clock,
      title: 'SLA Alert',
      description: '15 grievances will breach SLA in 4 hours',
      actionText: 'Escalate',
      iconColor: 'amber'
    }
  ]

  const recentGrievances = [
    { id: 'GR-2024-001', citizen: 'John Doe', category: 'Water Supply', status: 'In Progress', priority: 'High', date: '2024-01-15', sentiment: 'Urgent' },
    { id: 'GR-2024-002', citizen: 'Jane Smith', category: 'Electricity', status: 'Pending', priority: 'Medium', date: '2024-01-15', sentiment: 'Neutral' },
    { id: 'GR-2024-003', citizen: 'Bob Johnson', category: 'Road Repair', status: 'Resolved', priority: 'Low', date: '2024-01-14', sentiment: 'Calm' },
    { id: 'GR-2024-004', citizen: 'Alice Brown', category: 'Sanitation', status: 'In Progress', priority: 'High', date: '2024-01-14', sentiment: 'Angry' },
    { id: 'GR-2024-005', citizen: 'Charlie Wilson', category: 'Healthcare', status: 'Pending', priority: 'Medium', date: '2024-01-13', sentiment: 'Urgent' }
  ]

  const categoryBreakdown = [
    { name: 'Water Supply', value: 284 },
    { name: 'Electricity', value: 215 },
    { name: 'Road Repair', value: 198 },
    { name: 'Healthcare', value: 176 },
    { name: 'Sanitation', value: 143 },
    { name: 'Other', value: 268 }
  ]

  const getPriorityColor = (priority) => {
    if (priority === 'High') return 'text-red-400'
    if (priority === 'Medium') return 'text-amber-400'
    return 'text-green-400'
  }

  const getStatusBg = (status) => {
    if (status === 'Pending') return 'bg-blue-500/10 text-blue-300'
    if (status === 'In Progress') return 'bg-amber-500/10 text-amber-300'
    return 'bg-green-500/10 text-green-300'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold text-[#E6EDF3]">{getGreeting()} 👋</h1>
          <p className="text-[#7D8590]">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <p className="text-[#7D8590]">Here's your grievance management overview</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Grievances"
          value={stats.total}
          change="+2.5% from last week"
          changeType="positive"
          sparklineData={[20, 35, 25, 45, 38, 52, 48]}
          color="amber"
        />
        <StatCard
          label="Pending Cases"
          value={stats.pending}
          change="-8% from last week"
          changeType="positive"
          sparklineData={[65, 48, 55, 35, 42, 28, 15]}
          color="blue"
        />
        <StatCard
          label="In Progress"
          value={stats.inProgress}
          change="+12% from last week"
          changeType="positive"
          sparklineData={[15, 25, 35, 45, 52, 58, 65]}
          color="amber"
        />
        <StatCard
          label="Resolved Today"
          value={stats.resolved}
          change="+18% from last week"
          changeType="positive"
          sparklineData={[10, 18, 22, 28, 35, 42, 50]}
          color="green"
        />
      </div>

      {/* ML Insights Strip */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-[#E6EDF3]">AI Insights & Alerts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 overflow-x-auto pb-2">
          {mlInsights.map((insight, idx) => (
            <MLInsightCard
              key={idx}
              icon={insight.icon}
              title={insight.title}
              description={insight.description}
              actionText={insight.actionText}
              iconColor={insight.iconColor}
            />
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Grievances Table */}
        <div className="lg:col-span-2 bg-[#161B22] border border-[#2A3444] rounded-lg overflow-hidden">
          <div className="p-5 border-b border-[#2A3444]">
            <h3 className="text-lg font-bold text-[#E6EDF3]">Recent Grievances</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#0D1117]">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">ID</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Citizen</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Category</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase text-[#7D8590] tracking-wider">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A3444]">
                {recentGrievances.map((grievance) => (
                  <tr key={grievance.id} className="hover:bg-[#1C2333] transition-colors">
                    <td className="px-5 py-3 text-sm font-mono text-[#F59E0B]">{grievance.id}</td>
                    <td className="px-5 py-3 text-sm text-[#E6EDF3]">{grievance.citizen}</td>
                    <td className="px-5 py-3 text-sm">
                      <Badge text={grievance.category} variant="category" />
                    </td>
                    <td className="px-5 py-3 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBg(grievance.status)}`}>
                        {grievance.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm">
                      <span className={`font-bold ${getPriorityColor(grievance.priority)}`}>{grievance.priority}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-[#2A3444]">
            <a href="#" className="text-sm font-semibold text-[#F59E0B] hover:text-yellow-300 transition-colors">
              View all grievances →
            </a>
          </div>
        </div>

        {/* Category Breakdown & Top Officers */}
        <div className="space-y-6">
          {/* Category Breakdown */}
          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-5">
            <h3 className="text-lg font-bold text-[#E6EDF3] mb-4">Category Breakdown</h3>
            <div className="space-y-3">
              {categoryBreakdown.map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[#7D8590]">{cat.name}</span>
                    <span className="text-sm font-bold text-[#E6EDF3]">{cat.value}</span>
                  </div>
                  <div className="h-1.5 bg-[#2A3444] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#F59E0B] to-[#3B82F6]"
                      style={{ width: `${(cat.value / 284) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Officers */}
          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-5">
            <h3 className="text-lg font-bold text-[#E6EDF3] mb-4">Top Performing Officers</h3>
            <div className="space-y-0">
              {topOfficers.map((officer, idx) => (
                <OfficerRow
                  key={idx}
                  rank={officer.rank}
                  initials={officer.initials}
                  name={officer.name}
                  stats={officer.stats}
                  score={officer.score}
                  barColor={officer.barColor}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardOverview
