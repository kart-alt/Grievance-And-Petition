/**
 * Reusable UI Components for PulseHub
 */

import { TrendingUp, TrendingDown } from 'lucide-react'

export const StatCard = ({ title, value, change, sparkline, icon, color = 'emerald' }) => {
  const colors = {
    emerald: 'from-emerald-500 to-teal-600',
    teal: 'from-teal-500 to-cyan-600',
    blue: 'from-blue-500 to-cyan-500',
    red: 'from-red-500 to-pink-600',
  }

  const isPositive = change >= 0

  return (
    <div className="bg-[#1E293B] border border-[#475569] rounded-lg p-6 hover:border-[#64748B] transition-all hover:shadow-lg group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-400 font-medium">{title}</p>
          <p className="text-3xl font-bold text-white mt-2 group-hover:scale-105 transition-transform origin-left">
            {value}
          </p>
        </div>
        {icon && (
          <div className={`w-12 h-12 bg-gradient-to-br ${colors[color]} rounded-lg flex items-center justify-center text-white text-xl opacity-80`}>
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        {change !== undefined && (
          <>
            {isPositive ? (
              <TrendingUp size={16} className="text-emerald-400" />
            ) : (
              <TrendingDown size={16} className="text-red-400" />
            )}
            <span className={`text-sm font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              {isPositive ? '+' : ''}{change}% from last week
            </span>
          </>
        )}
      </div>

      {sparkline && (
        <div className="mt-4 h-8 opacity-60">
          {sparkline}
        </div>
      )}
    </div>
  )
}

export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-[#334155] text-gray-300 border border-[#64748B]',
    success: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/30',
    warning: 'bg-teal-500/20 text-teal-400 border border-teal-500/30',
    info: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    primary: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

export const Button = ({ children, variant = 'primary', size = 'md', disabled = false, ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg hover:shadow-emerald-500/20',
    secondary: 'bg-[#334155] text-gray-300 border border-[#64748B] hover:border-[#94A3B8] hover:bg-[#475569]',
    danger: 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20',
    ghost: 'text-gray-400 hover:text-white hover:bg-[#1A2235]',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <button
      className={`
        font-medium rounded-lg transition-all duration-150
        disabled:opacity-50 disabled:cursor-not-allowed
        active:scale-95
        ${variants[variant]} ${sizes[size]}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export const PriorityRing = ({ value = 75, label = 'High', size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'w-12 h-12' : size === 'md' ? 'w-16 h-16' : 'w-20 h-20'
  const textSize = size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base'
  
  const color = value >= 75 ? '#EF4444' : value >= 50 ? '#14B8A6' : value >= 25 ? '#10B981' : '#10B981'
  const bgColor = value >= 75 ? 'via-red-500' : value >= 50 ? 'via-teal-500' : value >= 25 ? 'via-emerald-500' : 'via-emerald-500'

  return (
    <div className={`${sizeClass} flex items-center justify-center relative`}>
      <svg className="w-full h-full transform -rotate-90">
        <circle cx="50%" cy="50%" r="45%" fill="none" stroke="#64748B" strokeWidth="2" />
        <circle
          cx="50%"
          cy="50%"
          r="45%"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeDasharray={`${(value / 100) * 283} 283`}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`${textSize} font-bold text-white`}>{value}%</span>
        <span className={`${textSize} text-gray-500`}>{label}</span>
      </div>
    </div>
  )
}

export const StatusBadge = ({ status, className = '' }) => {
  const statusMap = {
    'Submitted': { color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: '📤' },
    'In Review': { color: 'bg-teal-500/20 text-teal-400 border-teal-500/30', icon: '👀' },
    'In Progress': { color: 'bg-purple-500/20 text-purple-400 border-purple-500/30', icon: '⏳' },
    'Resolved': { color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', icon: '✅' },
    'Closed': { color: 'bg-gray-500/20 text-gray-400 border-gray-500/30', icon: '🔒' },
    'Escalated': { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: '⚠️' },
  }

  const styles = statusMap[status] || statusMap['Submitted']

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles.color} ${className}`}>
      <span>{styles.icon}</span>
      {status}
    </span>
  )
}

export const TimelineStep = ({ icon, label, timestamp, content, isLast = false }) => {
  return (
    <div className="flex gap-4 pb-6">
      {/* Timeline dot */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
          {icon}
        </div>
        {!isLast && <div className="w-1 bg-gray-600 flex-1 mt-2" style={{ minHeight: '40px' }} />}
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{timestamp}</p>
        {content && <p className="text-sm text-gray-400 mt-2">{content}</p>}
      </div>
    </div>
  )
}

export const GrievanceCard = ({ grievance, onExpand }) => {
  return (
    <div className="bg-[#1E293B] border border-[#64748B] rounded-lg p-4 hover:border-[#94A3B8] transition-all hover:shadow-lg group cursor-pointer" onClick={onExpand}>
      <div className="flex items-start gap-4">
        {/* Priority ring */}
        <div className="flex-shrink-0">
          <PriorityRing value={grievance.priority} size="sm" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-semibold text-white group-hover:text-teal-400 transition-colors truncate">
              {grievance.title}
            </h3>
            <StatusBadge status={grievance.status} />
          </div>

          <p className="text-xs text-gray-500 mb-2">{grievance.description}</p>

          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="info">{grievance.category}</Badge>
            <Badge variant="default">{grievance.department}</Badge>
            <span className="text-xs text-gray-600">Updated: {grievance.updatedAt}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export const LoadingSkeletonCard = () => {
  return (
    <div className="bg-[#1E293B] border border-[#64748B] rounded-lg p-4 animate-pulse">
      <div className="flex gap-4">
        <div className="w-16 h-16 bg-[#334155] rounded-full" />
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-[#334155] rounded w-3/4" />
          <div className="h-3 bg-[#334155] rounded w-1/2" />
          <div className="flex gap-2">
            <div className="h-6 bg-[#334155] rounded-full w-20" />
            <div className="h-6 bg-[#334155] rounded-full w-24" />
          </div>
        </div>
      </div>
    </div>
  )
}

export const EmptyState = ({ icon = '📭', title = 'No items found', description = 'Try adjusting your filters' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-500 text-center max-w-sm">{description}</p>
    </div>
  )
}
