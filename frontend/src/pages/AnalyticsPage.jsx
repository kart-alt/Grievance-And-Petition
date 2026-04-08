/**
 * Analytics Page - Charts & Reports
 */

import React, { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Users,
  Clock
} from 'lucide-react'

export const AnalyticsPage = () => {
  // Sample data for visualization
  const overviewStats = [
    { label: 'Total Cases', value: '1,284', change: '+2.5%', positive: true, icon: 'chart' },
    { label: 'Avg Resolution Time', value: '4.2 days', change: '-12%', positive: true, icon: 'clock' },
    { label: 'Satisfaction Rate', value: '87%', change: '+5.2%', positive: true, icon: 'smile' },
    { label: 'SLA Compliance', value: '94%', change: '+1.8%', positive: true, icon: 'target' }
  ]

  const categoryData = [
    { name: 'Water Supply', count: 284, percentage: 22 },
    { name: 'Electricity', count: 215, percentage: 17 },
    { name: 'Road Repair', count: 198, percentage: 15 },
    { name: 'Healthcare', count: 176, percentage: 14 },
    { name: 'Sanitation', count: 143, percentage: 11 },
    { name: 'Other', count: 268, percentage: 21 }
  ]

  const sentimentData = [
    { name: 'Calm', count: 380, color: '#10B981' },
    { name: 'Neutral', count: 542, color: '#7D8590' },
    { name: 'Urgent', count: 234, color: '#F59E0B' },
    { name: 'Angry', count: 128, color: '#EF4444' }
  ]

  const timelineData = [
    { week: 'Week 1', submitted: 120, resolved: 85, inProgress: 35 },
    { week: 'Week 2', submitted: 135, resolved: 92, inProgress: 43 },
    { week: 'Week 3', submitted: 110, resolved: 98, inProgress: 12 },
    { week: 'Week 4', submitted: 155, resolved: 118, inProgress: 37 },
    { week: 'Week 5', submitted: 142, resolved: 110, inProgress: 32 }
  ]

  const topOfficers = [
    { name: 'Rajesh Kumar', resolved: 45, rating: 4.8 },
    { name: 'Sneha Mishra', resolved: 42, rating: 4.7 },
    { name: 'Arun Joshi', resolved: 38, rating: 4.5 },
    { name: 'Priya Singh', resolved: 35, rating: 4.4 },
    { name: 'Vikram Patel', resolved: 32, rating: 4.2 }
  ]

  // Simple bar chart component
  const BarChart = ({ data, dataKey, maxValue }) => (
    <svg width="100%" height="200" viewBox="0 0 400 200" className="mx-auto">
      {data.map((item, idx) => {
        const barHeight = (item[dataKey] / maxValue) * 150
        const barWidth = 40
        const spacing = 70
        const x = 30 + idx * spacing
        const y = 150 - barHeight

        return (
          <g key={idx}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill="#F59E0B"
              rxfill="rgba(245, 158, 11, 0.7)"
              opacity="0.8"
              className="hover:opacity-100 transition-opacity"
            />
            <text
              x={x + barWidth / 2}
              y={item[dataKey] > 30 ? y + 15 : y - 10}
              textAnchor="middle"
              className="text-xs font-semibold"
              fill="#E6EDF3"
            >
              {item[dataKey]}
            </text>
            <text
              x={x + barWidth / 2}
              y={170}
              textAnchor="middle"
              className="text-xs"
              fill="#7D8590"
            >
              {item.week?.substring(0, 1) || item.category?.substring(0, 4)}
            </text>
          </g>
        )
      })}
    </svg>
  )

  // Sentiment pie chart
  const PieChart = () => {
    const total = sentimentData.reduce((sum, item) => sum + item.count, 0)
    let currentAngle = -90

    return (
      <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto">
        {sentimentData.map((item, idx) => {
          const value = item.count / total
          const angle = value * 360
          const radius = 80
          const startAngle = (currentAngle * Math.PI) / 180
          const endAngle = ((currentAngle + angle) * Math.PI) / 180

          const x1 = 100 + radius * Math.cos(startAngle)
          const y1 = 100 + radius * Math.sin(startAngle)
          const x2 = 100 + radius * Math.cos(endAngle)
          const y2 = 100 + radius * Math.sin(endAngle)

          const largeArcFlag = angle > 180 ? 1 : 0
          const d = [
            `M 100 100`,
            `L ${x1} ${y1}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
            'Z'
          ].join(' ')

          currentAngle += angle
          return (
            <path key={idx} d={d} fill={item.color} opacity="0.8" className="hover:opacity-100" />
          )
        })}

        {/* Center circle for donut effect */}
        <circle cx="100" cy="100" r="50" fill="#0D1117" />
        <text
          x="100"
          y="100"
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-lg font-bold"
          fill="#E6EDF3"
        >
          1,284
        </text>
      </svg>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#E6EDF3]">Analytics & Reports</h1>
        <p className="text-[#7D8590] text-sm mt-1">System-wide performance metrics and insights</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((stat, idx) => (
          <div key={idx} className="bg-[#161B22] border border-[#2A3444] rounded-lg p-4 hover:border-[#F59E0B] transition-colors">
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs uppercase text-[#7D8590] font-semibold tracking-wider">{stat.label}</span>
              <div className={`p-2 rounded-lg ${stat.positive ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                {stat.positive ? <TrendingUp size={14} className="text-green-400" /> : <TrendingDown size={14} className="text-red-400" />}
              </div>
            </div>
            <div className="text-2xl font-bold text-[#E6EDF3] mb-2">{stat.value}</div>
            <div className={`text-sm font-semibold ${stat.positive ? 'text-green-400' : 'text-red-400'}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
          <h3 className="text-lg font-bold text-[#E6EDF3] mb-4">Category Distribution</h3>
          <div className="space-y-3">
            {categoryData.map((cat, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-[#7D8590]">{cat.name}</span>
                  <span className="text-sm font-bold text-[#E6EDF3]">{cat.count}</span>
                </div>
                <div className="h-2 bg-[#2A3444] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#F59E0B] via-[#3B82F6] to-[#10B981]"
                    style={{ width: `${cat.percentage * 4}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
          <h3 className="text-lg font-bold text-[#E6EDF3] mb-4">Sentiment Breakdown</h3>
          <div className="flex items-center gap-8">
            <PieChart />
            <div className="space-y-3">
              {sentimentData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-[#7D8590]">{item.name}</span>
                  <span className="text-sm font-bold text-[#E6EDF3]">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
        <h3 className="text-lg font-bold text-[#E6EDF3] mb-4">Weekly Trends</h3>
        <div className="space-y-6">
          <div>
            <p className="text-sm text-[#7D8590] font-semibold mb-3">Grievances Submitted</p>
            <BarChart data={timelineData} dataKey="submitted" maxValue={155} />
          </div>
          <div>
            <p className="text-sm text-[#7D8590] font-semibold mb-3">Cases Resolved</p>
            <BarChart data={timelineData} dataKey="resolved" maxValue={118} />
          </div>
        </div>
      </div>

      {/* Performance Rankings */}
      <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6">
        <h3 className="text-lg font-bold text-[#E6EDF3] mb-4">Top Performing Officers</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2A3444]">
                <th className="text-left px-4 py-3 text-xs font-bold uppercase text-[#7D8590]">Rank</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase text-[#7D8590]">Officer</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase text-[#7D8590]">Resolved</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase text-[#7D8590]">Rating</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase text-[#7D8590]">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A3444]">
              {topOfficers.map((officer, idx) => (
                <tr key={idx} className="hover:bg-[#1C2333] transition-colors">
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-sm font-bold ${
                      idx === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                      idx === 1 ? 'bg-gray-500/20 text-gray-400' :
                      idx === 2 ? 'bg-orange-500/20 text-orange-400' :
                      'text-[#E6EDF3] bg-[#2A3444]'
                    }`}>
                      {idx + 1}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-[#E6EDF3]">{officer.name}</td>
                  <td className="px-4 py-3 text-sm text-[#7D8590]">{officer.resolved}</td>
                  <td className="px-4 py-3 text-sm font-bold text-[#F59E0B]">⭐ {officer.rating}</td>
                  <td className="px-4 py-3">
                    <TrendingUp size={16} className="text-green-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
