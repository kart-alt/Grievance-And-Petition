/**
 * Advanced UI Components
 */

import { useState, useEffect } from 'react'
import { ChevronDown, ChevronUp, X, Search, AlertCircle } from 'lucide-react'

export const DataTable = ({ columns, data, onRowClick, loading = false, sortable = true }) => {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [selected, setSelected] = useState([])

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0
    const aVal = a[sortKey]
    const bVal = b[sortKey]
    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-12 bg-[#1E293B] border border-[#64748B] rounded animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#64748B]">
            {columns.map(col => (
              <th
                key={col.key}
                onClick={() => sortable && col.sortable !== false && handleSort(col.key)}
                className={`px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider ${
                  sortable && col.sortable !== false ? 'cursor-pointer hover:text-gray-300' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  {col.label}
                  {sortable && col.sortable !== false && sortKey === col.key && (
                    <span className="text-teal-400">
                      {sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, idx) => (
            <tr
              key={idx}
              onClick={() => onRowClick?.(row)}
              className="border-b border-[#64748B] hover:bg-[#334155] transition-colors cursor-pointer"
            >
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3 text-sm text-gray-300">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const ConfirmDialog = ({ isOpen, title, description, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel', danger = false }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-[#0F172A] border border-[#64748B] rounded-lg p-6 max-w-sm w-full mx-4 animate-in fade-in zoom-in-95">
        <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
          {danger && <AlertCircle size={20} className="text-red-500" />}
          {title}
        </h2>
        <p className="text-gray-400 text-sm mb-6">{description}</p>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-[#334155] transition-all"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-all ${
              danger
                ? 'bg-red-500/20 hover:bg-red-500/30 border border-red-500/30'
                : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:shadow-lg'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

export const Toast = ({ message, type = 'info', onClose, duration = 4000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
  }

  const colors = {
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    error: 'border-red-500/30 bg-red-500/10 text-red-400',
    warning: 'border-teal-500/30 bg-teal-500/10 text-teal-400',
    info: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
  }

  return (
    <div className={`fixed bottom-4 right-4 p-4 rounded-lg border flex items-center gap-3 animate-in slide-in-from-right-full z-50 ${colors[type]}`}>
      <span className="text-xl">{icons[type]}</span>
      <p className="text-sm font-medium">{message}</p>
      <button onClick={onClose} className="ml-2">
        <X size={16} />
      </button>
    </div>
  )
}

export const SearchSpotlight = ({ isOpen, onClose, onSelect, items = [] }) => {
  const [query, setQuery] = useState('')
  const [filtered, setFiltered] = useState(items)

  useEffect(() => {
    if (!query) {
      setFiltered(items)
    } else {
      setFiltered(
        items.filter(item =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.description?.toLowerCase().includes(query.toLowerCase())
        )
      )
    }
  }, [query, items])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        isOpen ? onClose() : null
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 z-50" onClick={onClose}>
      <div className="bg-[#0F172A] border border-[#64748B] rounded-lg w-full max-w-2xl mx-4 overflow-hidden animate-in fade-in zoom-in-95" onClick={e => e.stopPropagation()}>
        {/* Search input */}
        <div className="p-4 border-b border-[#64748B]">
          <div className="flex items-center gap-3 bg-[#334155] rounded-lg px-3 py-2">
            <Search size={18} className="text-gray-600" />
            <input
              autoFocus
              type="text"
              placeholder="Search anything... (CMD+K)"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-gray-600 focus:outline-none text-sm"
            />
          </div>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {filtered.length > 0 ? (
            <div className="divide-y divide-[#64748B]">
              {filtered.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelect(item)
                    onClose()
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-[#334155] transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white group-hover:text-teal-400 transition-colors truncate">{item.label}</p>
                      {item.description && <p className="text-xs text-gray-500 truncate">{item.description}</p>}
                    </div>
                  </div>
                  <span className="text-xs text-gray-600 ml-2 flex-shrink-0">{item.shortcut}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-gray-500 text-sm">No results found for "{query}"</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-[#64748B] flex items-center justify-between bg-[#334155] text-xs text-gray-500">
          <div className="flex gap-4">
            <span>↑↓ to navigate</span>
            <span>Enter to select</span>
          </div>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  )
}

export const MultiStepForm = ({ steps, currentStep, onNext, onPrev, onSubmit, children }) => {
  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  idx <= currentStep
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                    : 'bg-[#1A2235] text-gray-500 border border-[#1E2D45]'
                }`}
              >
                {idx + 1}
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 transition-all ${idx < currentStep ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-[#1E2D45]'}`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400">
          {steps[currentStep].title}
        </p>
      </div>

      {/* Content */}
      <div className="min-h-96">{children}</div>

      {/* Action buttons */}
      <div className="flex gap-3 justify-between mt-8 pt-6 border-t border-[#1E2D45]">
        <button
          onClick={onPrev}
          disabled={currentStep === 0}
          className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-[#1A2235] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          ← Previous
        </button>

        {currentStep === steps.length - 1 ? (
          <button
            onClick={onSubmit}
            className="px-6 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-yellow-400 to-orange-500 hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={onNext}
            className="px-6 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-yellow-400 to-orange-500 hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}

export const FilterPanel = ({ filters, onFilterChange, categories = [], departments = [] }) => {
  return (
    <div className="bg-[#111827] border border-[#1E2D45] rounded-lg p-4 space-y-4">
      <h3 className="text-sm font-semibold text-white">Filters</h3>

      {/* Status filter */}
      <div>
        <label className="text-xs font-medium text-gray-400 block mb-2">Status</label>
        <select
          value={filters.status || ''}
          onChange={e => onFilterChange({ ...filters, status: e.target.value })}
          className="w-full px-3 py-2 bg-[#1A2235] border border-[#1E2D45] rounded-lg text-sm text-white focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/30"
        >
          <option value="">All Status</option>
          <option value="Submitted">Submitted</option>
          <option value="In Review">In Review</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {/* Category filter */}
      {categories.length > 0 && (
        <div>
          <label className="text-xs font-medium text-gray-400 block mb-2">Category</label>
          <select
            value={filters.category || ''}
            onChange={e => onFilterChange({ ...filters, category: e.target.value })}
            className="w-full px-3 py-2 bg-[#1A2235] border border-[#1E2D45] rounded-lg text-sm text-white focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/30"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      )}

      {/* Department filter */}
      {departments.length > 0 && (
        <div>
          <label className="text-xs font-medium text-gray-400 block mb-2">Department</label>
          <select
            value={filters.department || ''}
            onChange={e => onFilterChange({ ...filters, department: e.target.value })}
            className="w-full px-3 py-2 bg-[#1A2235] border border-[#1E2D45] rounded-lg text-sm text-white focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/30"
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
      )}

      {/* Clear button */}
      <button
        onClick={() => onFilterChange({})}
        className="w-full px-3 py-2 text-xs font-medium text-gray-400 hover:text-white hover:bg-[#1A2235] rounded-lg transition-all"
      >
        Clear Filters
      </button>
    </div>
  )
}
