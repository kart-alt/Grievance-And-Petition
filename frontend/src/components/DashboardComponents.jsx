/**
 * GrievanceAI Dashboard - Reusable Components
 * Dark Navy SaaS Theme
 */

import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Bell, Settings, LogOut } from 'lucide-react'

// Stat Card Component
export const StatCard = ({ label, value, change, changeType = 'positive', sparklineData, color = 'amber' }) => {
  const [displayValue, setDisplayValue] = useState(0)
  
  useEffect(() => {
    let current = 0
    const target = parseInt(value)
    const increment = target / 30
    const interval = setInterval(() => {
      current += increment
      if (current >= target) {
        setDisplayValue(target)
        clearInterval(interval)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, 20)
    return () => clearInterval(interval)
  }, [value])

  const sparklineColor = color === 'amber' ? '#F59E0B' : color === 'blue' ? '#3B82F6' : color === 'green' ? '#10B981' : '#EF4444'

  return (
    <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-6 hover:border-[#3A4454] transition-all group">
      <div className="flex items-start justify-between mb-4">
        <span className="text-xs uppercase text-[#7D8590] font-semibold tracking-wider">{label}</span>
      </div>
      <div className="mb-4">
        <div className="text-4xl font-bold text-[#E6EDF3] group-hover:scale-105 transition-transform origin-left">
          {displayValue.toLocaleString()}
        </div>
        <div className={`text-sm mt-2 flex items-center gap-1 ${changeType === 'positive' ? 'text-green-400' : 'text-red-400'}`}>
          {changeType === 'positive' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {change}
        </div>
      </div>
      {sparklineData && (
        <svg width="100%" height="28" viewBox="0 0 80 28" preserveAspectRatio="none" className="opacity-60">
          <polyline
            points={sparklineData.map((v, i) => `${(i / (sparklineData.length - 1)) * 80},${28 - (v / 100) * 28}`).join(' ')}
            fill="none"
            stroke={sparklineColor}
            strokeWidth="1.5"
          />
        </svg>
      )}
    </div>
  )
}

// ML Insight Card
export const MLInsightCard = ({ icon: Icon, title, description, actionText, iconColor = 'red' }) => {
  const bgColor = {
    red: 'bg-red-500/10 border-red-500/20',
    amber: 'bg-amber-500/10 border-amber-500/20',
    blue: 'bg-blue-500/10 border-blue-500/20',
    green: 'bg-green-500/10 border-green-500/20'
  }[iconColor]

  const iconBg = {
    red: 'bg-red-500/20',
    amber: 'bg-amber-500/20',
    blue: 'bg-blue-500/20',
    green: 'bg-green-500/20'
  }[iconColor]

  const iconColor_text = {
    red: 'text-red-400',
    amber: 'text-amber-400',
    blue: 'text-blue-400',
    green: 'text-green-400'
  }[iconColor]

  return (
    <div className={`${bgColor} border rounded-lg p-5 hover:border-opacity-100 transition-all flex flex-col gap-3`}>
      <div className="flex items-start gap-3">
        <div className={`${iconBg} rounded-lg p-2 flex-shrink-0`}>
          <Icon size={18} className={iconColor_text} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-bold text-[#E6EDF3]">{title}</h4>
          <p className="text-xs text-[#7D8590] mt-1 line-clamp-2">{description}</p>
        </div>
      </div>
      <a href="#" className="text-xs font-semibold text-[#F59E0B] hover:text-yellow-300 transition-colors">
        {actionText} →
      </a>
    </div>
  )
}

// Badge Component
export const Badge = ({ text, variant = 'submitted' }) => {
  const styles = {
    submitted: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    review: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    escalated: 'bg-red-500/20 text-red-300 border border-red-500/30',
    resolved: 'bg-green-500/20 text-green-300 border border-green-500/30',
    category: 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
  }[variant]

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${styles}`}>
      {text}
    </span>
  )
}

// Priority Ring Component
export const PriorityRing = ({ score }) => {
  const getColor = (s) => {
    if (s >= 75) return '#EF4444' // red
    if (s >= 50) return '#F59E0B' // amber
    return '#10B981' // green
  }

  const color = getColor(score)
  const circumference = 2 * Math.PI * 18
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <svg width="40" height="40" viewBox="0 0 40 40" className="transform -rotate-90">
        <circle cx="20" cy="20" r="18" fill="none" stroke="#2A3444" strokeWidth="2" />
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-xs font-bold text-[#E6EDF3]">{score}</span>
    </div>
  )
}

// Avatar Component
export const Avatar = ({ initials, gradientFrom, gradientTo, size = 'md' }) => {
  const sizeClass = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  }[size]

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold text-white bg-gradient-to-br from-${gradientFrom} to-${gradientTo}`}
      style={{ backgroundImage: `linear-gradient(to bottom right, ${gradientFrom}, ${gradientTo})` }}
    >
      {initials}
    </div>
  )
}

// Sidebar Nav Item
export const SidebarNavItem = ({ icon: Icon, label, active = false, badge = null }) => {
  return (
    <a
      href="#"
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative group ${
        active
          ? 'bg-[#1C2333] border-l-4 border-[#F59E0B]'
          : 'text-[#7D8590] hover:text-[#E6EDF3] hover:bg-[#1C2333]'
      }`}
    >
      {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F59E0B] rounded-r" />}
      <Icon size={18} className={active ? 'text-[#F59E0B]' : ''} />
      <span className={`text-sm font-medium ${active ? 'text-[#E6EDF3] font-bold' : ''}`}>{label}</span>
      {badge && (
        <span className="ml-auto bg-[#F59E0B] text-[#0D1117] text-xs font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </a>
  )
}

// Sentiment Dot
export const SentimentDot = ({ sentiment }) => {
  const colors = {
    Angry: 'bg-red-500',
    Urgent: 'bg-orange-500',
    Neutral: 'bg-gray-500',
    Calm: 'bg-green-500'
  }

  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${colors[sentiment] || 'bg-gray-500'}`} />
      <span className="text-xs text-[#7D8590]">{sentiment}</span>
    </div>
  )
}

// ML Confidence Bar
export const ConfidenceBar = ({ percentage }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-[#2A3444] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#F59E0B] to-[#10B981]"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-[#7D8590] min-w-[2.5rem]">{percentage}%</span>
    </div>
  )
}

// Officer Row
export const OfficerRow = ({ rank, initials, name, stats, score, barColor }) => {
  const rankColor = rank === 1 ? 'text-[#F59E0B]' : rank === 2 ? 'text-gray-400' : 'text-orange-600'
  const scoreColor = score >= 90 ? 'text-green-400' : score >= 80 ? 'text-blue-400' : 'text-amber-400'

  return (
    <div className="flex items-center gap-3 py-3 border-b border-[#2A3444] last:border-b-0">
      <span className={`font-bold text-lg min-w-[1.5rem] ${rankColor}`}>{rank}</span>
      <Avatar initials={initials} gradientFrom="#3B82F6" gradientTo="#F59E0B" size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#E6EDF3]">{name}</p>
        <p className="text-xs text-[#7D8590]">{stats}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-20 h-1.5 bg-[#2A3444] rounded-full overflow-hidden">
          <div className={`h-full bg-${barColor}`} style={{ width: `${score}%` }} />
        </div>
        <span className={`text-sm font-bold ${scoreColor} min-w-[2rem]`}>{score}%</span>
      </div>
    </div>
  )
}

export default {
  StatCard,
  MLInsightCard,
  Badge,
  PriorityRing,
  Avatar,
  SidebarNavItem,
  SentimentDot,
  ConfidenceBar,
  OfficerRow
}
