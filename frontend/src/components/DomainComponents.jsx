/**
 * Domain-Specific Components for Grievances, Petitions, and ML
 */

import { useState } from 'react'
import { ChevronDown, Eye, Lock, Share2, Copy, CheckCircle } from 'lucide-react'
import { Badge, StatusBadge, PriorityRing, TimelineStep } from './UIComponents'

export const PetitionCard = ({ petition, onSign, isSigned = false }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-[#1E293B] border border-[#64748B] rounded-lg overflow-hidden hover:border-[#94A3B8] transition-all hover:shadow-lg group">
      {/* Header */}
      <div className="p-5 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-sm font-semibold text-white group-hover:text-teal-400 transition-colors line-clamp-2 flex-1">
            {petition.title}
          </h3>
          <Badge variant="primary">📋 {petition.category}</Badge>
        </div>

        <p className="text-xs text-gray-500 line-clamp-2 mb-4">{petition.description}</p>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-400">{petition.signatures} signatures</span>
            <span className="text-xs text-gray-600">{Math.round((petition.signatures / petition.targetSignatures) * 100)}%</span>
          </div>
          <div className="h-2 bg-[#334155] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500"
              style={{ width: `${(petition.signatures / petition.targetSignatures) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-600 mt-1">Target: {petition.targetSignatures}</span>
        </div>

        {/* Meta info */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Created {petition.createdAt}</span>
          <ChevronDown
            size={16}
            className={`text-gray-600 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-[#64748B] p-5 bg-[#1A2B3C] space-y-4">
          <p className="text-sm text-gray-400">{petition.fullDescription}</p>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-[#1A2235] rounded-lg p-3">
              <p className="text-gray-600 mb-1">Created by</p>
              <p className="text-white font-medium">{petition.createdBy}</p>
            </div>
            <div className="bg-[#1A2235] rounded-lg p-3">
              <p className="text-gray-600 mb-1">Status</p>
              <StatusBadge status={petition.status} />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-4">
            <button
              onClick={() => onSign(petition.id)}
              disabled={isSigned}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isSigned
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg'
              }`}
            >
              {isSigned ? <span className="flex items-center justify-center gap-2"><CheckCircle size={16} /> Signed</span> : 'Sign Petition'}
            </button>
            <button className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-[#334155] border border-[#64748B] transition-all">
              <Share2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export const MLInsightCard = ({ prediction, onEdit }) => {
  return (
    <div className="bg-[#1E293B] border border-[#64748B] rounded-lg p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">ML Prediction</h3>
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
          ML
        </div>
      </div>

      <div className="space-y-3">
        {/* Category */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Predicted Category</p>
            <p className="text-sm font-semibold text-white">{prediction.category}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-emerald-400">{prediction.categoryConfidence}%</p>
            <p className="text-xs text-gray-600">Confidence</p>
          </div>
        </div>

        {/* Priority */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Predicted Priority</p>
            <p className="text-sm font-semibold text-white">{prediction.priority}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-teal-400">{prediction.priorityConfidence}%</p>
            <p className="text-xs text-gray-600">Confidence</p>
          </div>
        </div>

        {/* Sentiment */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Sentiment Analysis</p>
            <p className="text-sm font-semibold text-white">{prediction.sentiment}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-blue-400">{prediction.sentimentScore}%</p>
            <p className="text-xs text-gray-600">Score</p>
          </div>
        </div>

        {/* Department */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Recommended Department</p>
            <p className="text-sm font-semibold text-white">{prediction.department}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-teal-400">{prediction.departmentConfidence}%</p>
            <p className="text-xs text-gray-600">Confidence</p>
          </div>
        </div>
      </div>

      {/* Override button */}
      <button
        onClick={onEdit}
        className="w-full px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-[#334155] border border-[#64748B] transition-all"
      >
        Override Prediction
      </button>
    </div>
  )
}

export const GrievanceTimeline = ({ timeline }) => {
  return (
    <div className="bg-[#1E293B] border border-[#64748B] rounded-lg p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Timeline</h3>
      <div className="space-y-0">
        {timeline.map((event, idx) => (
          <TimelineStep
            key={idx}
            icon={event.icon}
            label={event.label}
            timestamp={event.timestamp}
            content={event.content}
            isLast={idx === timeline.length - 1}
          />
        ))}
      </div>
    </div>
  )
}

export const NotificationItem = ({ notification, onRead, onDelete }) => {
  return (
    <div className={`p-4 rounded-lg border transition-all hover:shadow-lg group ${
      notification.read
        ? 'bg-[#1E293B] border-[#64748B]'
        : 'bg-[#1A2235] border-[#2A3E5F]'
    }`}>
      <div className="flex items-start gap-3">
        {/* Avatar or icon */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {notification.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className={`text-sm font-medium ${notification.read ? 'text-gray-300' : 'text-white'}`}>
                {notification.title}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{notification.timestamp}</p>
            </div>
            {!notification.read && <div className="w-2 h-2 rounded-full bg-yellow-400 mt-1.5 flex-shrink-0" />}
          </div>

          <p className="text-xs text-gray-400 mt-2 line-clamp-2">{notification.message}</p>

          {/* Action buttons */}
          <div className="flex items-center gap-2 mt-3">
            {!notification.read && (
              <button
                onClick={() => onRead(notification.id)}
                className="text-xs text-gray-500 hover:text-yellow-400 transition-colors"
              >
                Mark as read
              </button>
            )}
            <button
              onClick={() => onDelete(notification.id)}
              className="ml-auto text-xs text-gray-600 hover:text-red-400 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export const AvatarStack = ({ avatars, max = 3, size = 'md' }) => {
  const displayAvatars = avatars.slice(0, max)
  const remaining = Math.max(0, avatars.length - max)

  const sizeClass = size === 'sm' ? 'w-7 h-7 text-xs' : size === 'md' ? 'w-10 h-10 text-sm' : 'w-12 h-12 text-base'

  return (
    <div className="flex -space-x-2">
      {displayAvatars.map((avatar, idx) => (
        <div
          key={idx}
          className={`${sizeClass} rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-semibold border-2 border-[#111827]`}
          title={avatar.name}
        >
          {avatar.initials || avatar.name?.[0]}
        </div>
      ))}
      {remaining > 0 && (
        <div className={`${sizeClass} rounded-full bg-[#1A2235] border-2 border-[#111827] flex items-center justify-center text-gray-400 font-semibold`}>
          +{remaining}
        </div>
      )}
    </div>
  )
}

export const SLATimer = ({ deadline, severity = 'medium' }) => {
  const now = new Date()
  const deadlineTime = new Date(deadline)
  const diffMs = deadlineTime - now
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))

  const isExpired = diffMs < 0
  const isUrgent = diffHours < 4

  let color = 'text-emerald-400'
  if (isExpired) color = 'text-red-400'
  else if (isUrgent) color = 'text-red-500'
  else if (diffHours < 12) color = 'text-amber-400'

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1A2235] border border-[#1E2D45]`}>
      <div className={`w-2 h-2 rounded-full ${isExpired ? 'bg-red-500' : isUrgent ? 'bg-red-400' : 'bg-emerald-400'}`} />
      <span className={`text-xs font-medium ${color}`}>
        {isExpired ? 'SLA Expired' : `${diffHours}h ${diffMins}m left`}
      </span>
    </div>
  )
}

export const SkeletonLoader = ({ count = 3, type = 'card' }) => {
  if (type === 'card') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="bg-[#111827] border border-[#1E2D45] rounded-lg p-4 animate-pulse">
            <div className="space-y-3">
              <div className="h-4 bg-[#1A2235] rounded w-3/4" />
              <div className="h-3 bg-[#1A2235] rounded w-1/2" />
              <div className="flex gap-2">
                <div className="h-6 bg-[#1A2235] rounded-full w-20" />
                <div className="h-6 bg-[#1A2235] rounded-full w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (type === 'table') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="h-12 bg-[#111827] border border-[#1E2D45] rounded animate-pulse" />
        ))}
      </div>
    )
  }

  return null
}

export const CategoryBadge = ({ category, count }) => {
  const colors = {
    Infrastructure: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Healthcare: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    Education: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    Safety: 'bg-red-500/20 text-red-400 border-red-500/30',
    Environment: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    Administration: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  }

  const style = colors[category] || colors.Administration

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium ${style}`}>
      <span>📂</span>
      <span>{category}</span>
      {count && <span className="ml-1 text-xs opacity-75">({count})</span>}
    </div>
  )
}

export const StatComparison = ({ current, previous, label, unit = '' }) => {
  const diff = current - previous
  const percent = ((diff / previous) * 100).toFixed(1)
  const isPositive = diff >= 0

  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500">{label}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-white">{current}{unit}</span>
        <span className={`text-xs font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{percent}%
        </span>
      </div>
      <p className="text-xs text-gray-600">vs {previous}{unit} last period</p>
    </div>
  )
}
