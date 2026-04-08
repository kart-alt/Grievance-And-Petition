/**
 * Component Usage Guide - PulseHub UI Component Library
 * 
 * This file serves as documentation for all 24+ reusable components
 * Copy-paste examples below when implementing pages
 */

// ============================================================================
// CORE UI COMPONENTS (UIComponents.jsx)
// ============================================================================

/**
 * StatCard - Metric display with trend
 * 
 * @prop {string} title - Card title
 * @prop {string|number} value - Main value to display
 * @prop {number} change - Percentage change (positive/negative)
 * @prop {ReactNode} sparkline - Optional sparkline chart
 * @prop {ReactNode} icon - Emoji or icon  
 * @prop {string} color - Color scheme: emerald|amber|blue|red
 * 
 * @example
 * <StatCard 
 *   title="Total Grievances"
 *   value="1,243"
 *   change={12.5}
 *   icon="📊"
 *   color="emerald"
 * />
 */

/**
 * Badge - Flexible badge component
 * 
 * @prop {ReactNode} children - Content
 * @prop {string} variant - default|success|danger|warning|info|primary
 * @prop {string} className - Additional CSS classes
 * 
 * @example
 * <Badge variant="success">✅ Resolved</Badge>
 * <Badge variant="danger">❌ Error</Badge>
 */

/**
 * Button - Reusable button
 * 
 * @prop {ReactNode} children - Button text
 * @prop {string} variant - primary|secondary|danger|success|ghost
 * @prop {string} size - sm|md|lg
 * @prop {boolean} disabled - Disable button
 * @prop {function} onClick - Click handler
 * 
 * @example
 * <Button variant="primary" size="md" onClick={() => {}}>
 *   Submit
 * </Button>
 * 
 * <Button variant="secondary" disabled>
 *   Previous
 * </Button>
 */

/**
 * PriorityRing - Circular progress indicator
 * 
 * @prop {number} value - Progress percentage (0-100)
 * @prop {string} label - Label text (e.g., "High", "Medium")
 * @prop {string} size - sm|md|lg
 * 
 * @example
 * <PriorityRing value={75} label="High" size="md" />
 * <PriorityRing value={45} label="Medium" size="sm" />
 */

/**
 * StatusBadge - Status indicator with icon
 * 
 * @prop {string} status - Submitted|In Review|In Progress|Resolved|Closed|Escalated
 * @prop {string} className - Additional CSS
 * 
 * @example
 * <StatusBadge status="In Progress" />
 * <StatusBadge status="Resolved" />
 */

/**
 * TimelineStep - Single timeline entry
 * 
 * @prop {ReactNode} icon - Icon/emoji
 * @prop {string} label - Event label
 * @prop {string} timestamp - Time display
 * @prop {string} content - Optional description
 * @prop {boolean} isLast - Hide connecting line if true
 * 
 * @example
 * <TimelineStep
 *   icon="📤"
 *   label="Submitted"
 *   timestamp="2024-01-15"
 *   content="Your grievance was submitted"
 * />
 */

/**
 * GrievanceCard - Full grievance display
 * 
 * @prop {Object} grievance - Grievance data object
 * @prop {function} onExpand - Expand handler
 * 
 * @example
 * <GrievanceCard
 *   grievance={{
 *     id: '123',
 *     title: 'Pothole on Main Street',
 *     description: '...',
 *     status: 'In Progress',
 *     category: 'Infrastructure',
 *     priority: 75
 *   }}
 *   onExpand={() => setExpanded(true)}
 * />
 */

/**
 * LoadingSkeletonCard - Loading placeholder
 * Single card skeleton that pulses
 * 
 * @example
 * {loading ? <LoadingSkeletonCard /> : <YourContent />}
 */

/**
 * EmptyState - No results placeholder
 * 
 * @prop {string} icon - Emoji icon
 * @prop {string} title - Heading
 * @prop {string} description - Description
 * 
 * @example
 * <EmptyState
 *   icon="📭"
 *   title="No grievances"
 *   description="Submit your first grievance"
 * />
 */

// ============================================================================
// ADVANCED COMPONENTS (AdvancedComponents.jsx)
// ============================================================================

/**
 * DataTable - Sortable, filterable data grid
 * 
 * @prop {Array} columns - Column definitions [{key, label, sortable, render}]
 * @prop {Array} data - Row data
 * @prop {function} onRowClick - Row click handler
 * @prop {boolean} loading - Show loading skeleton
 * @prop {boolean} sortable - Enable sorting
 * 
 * @example
 * <DataTable
 *   columns={[
 *     { key: 'title', label: 'Title', sortable: true },
 *     { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
 *     { key: 'date', label: 'Date' }
 *   ]}
 *   data={grievances}
 *   onRowClick={(row) => navigate(`/grievances/${row.id}`)}
 * />
 */

/**
 * ConfirmDialog - Modal confirmation
 * 
 * @prop {boolean} isOpen - Show dialog
 * @prop {string} title - Header title
 * @prop {string} description - Description text
 * @prop {function} onConfirm - Confirm handler
 * @prop {function} onCancel - Cancel handler
 * @prop {string} confirmText - Confirm button text
 * @prop {string} cancelText - Cancel button text
 * @prop {boolean} danger - Red theme for dangerous actions
 * 
 * @example
 * const [open, setOpen] = useState(false)
 * <button onClick={() => setOpen(true)}>Delete</button>
 * <ConfirmDialog
 *   isOpen={open}
 *   title="Delete grievance?"
 *   description="This action cannot be undone"
 *   danger
 *   onConfirm={() => { deleteGrievance(); setOpen(false) }}
 *   onCancel={() => setOpen(false)}
 * />
 */

/**
 * Toast - Notification toast
 * 
 * @prop {string} message - Message text
 * @prop {string} type - success|error|warning|info
 * @prop {function} onClose - Close handler
 * @prop {number} duration - MS before auto-close (default 4000)
 * 
 * @example
 * const [showToast, setShowToast] = useState(false)
 * <Toast message="Grievance submitted!" type="success" onClose={() => setShowToast(false)} />
 */

/**
 * SearchSpotlight - CMD+K search modal
 * 
 * @prop {boolean} isOpen - Show modal
 * @prop {function} onClose - Close handler
 * @prop {function} onSelect - Item selected handler
 * @prop {Array} items - Searchable items [{label, icon, description, shortcut}]
 * 
 * @example
 * const [search, setSearch] = useState(false)
 * <SearchSpotlight
 *   isOpen={search}
 *   onClose={() => setSearch(false)}
 *   onSelect={(item) => navigate(item.path)}
 *   items={[
 *     { label: 'Submit Grievance', icon: '📝', description: 'File new grievance', path: '/submit' },
 *     { label: 'My Grievances', icon: '📋', description: 'View submitted', path: '/grievances' }
 *   ]}
 * />
 */

/**
 * MultiStepForm - Multi-step wizard
 * 
 * @prop {Array} steps - Step definitions [{title}]
 * @prop {number} currentStep - Current step index
 * @prop {function} onNext - Next button handler
 * @prop {function} onPrev - Prev button handler
 * @prop {function} onSubmit - Submit handler
 * @prop {ReactNode} children - Current step content
 * 
 * @example
 * const [step, setStep] = useState(0)
 * <MultiStepForm
 *   steps={[
 *     { title: 'Details' },
 *     { title: 'Description' },
 *     { title: 'Review' }
 *   ]}
 *   currentStep={step}
 *   onNext={() => setStep(s => s + 1)}
 *   onPrev={() => setStep(s => s - 1)}
 *   onSubmit={() => submitForm()}
 * >
 *   {step === 0 && <DetailsForm />}
 *   {step === 1 && <DescriptionForm />}
 *   {step === 2 && <ReviewForm />}
 * </MultiStepForm>
 */

/**
 * FilterPanel - Filter sidebar
 * 
 * @prop {Object} filters - Current filters {status, category, department}
 * @prop {function} onFilterChange - Filter update handler
 * @prop {Array} categories - Category options
 * @prop {Array} departments - Department options
 * 
 * @example
 * const [filters, setFilters] = useState({})
 * <FilterPanel
 *   filters={filters}
 *   onFilterChange={setFilters}
 *   categories={['Infrastructure', 'Water', 'Safety']}
 *   departments={['Public Works', 'Health', 'Education']}
 * />
 */

// ============================================================================
// DOMAIN-SPECIFIC COMPONENTS (DomainComponents.jsx)
// ============================================================================

/**
 * PetitionCard - Petition display with progress
 * 
 * @prop {Object} petition - Petition data
 * @prop {function} onSign - Sign handler
 * @prop {boolean} isSigned - User has signed
 * 
 * @example
 * <PetitionCard
 *   petition={{
 *     id: '123',
 *     title: 'Fix Street Lighting',
 *     category: 'Safety',
 *     signatures: 245,
 *     targetSignatures: 1000,
 *     description: '...'
 *   }}
 *   onSign={(id) => signPetition(id)}
 *   isSigned={false}
 * />
 */

/**
 * MLInsightCard - ML Prediction display
 * 
 * @prop {Object} prediction - ML prediction results
 * @prop {function} onEdit - Override handler
 * 
 * Expects prediction object:
 * {
 *   category: 'Infrastructure',
 *   categoryConfidence: 89,
 *   priority: 'High',
 *   priorityConfidence: 76,
 *   sentiment: 'Negative',
 *   sentimentScore: 85,
 *   department: 'Public Works',
 *   departmentConfidence: 92
 * }
 * 
 * @example
 * <MLInsightCard
 *   prediction={mlResults}
 *   onEdit={() => setShowOverride(true)}
 * />
 */

/**
 * GrievanceTimeline - Full timeline
 * 
 * @prop {Array} timeline - Timeline entries [{icon, label, timestamp, content, isLast}]
 * 
 * @example
 * <GrievanceTimeline
 *   timeline={[
 *     { icon: '📤', label: 'Submitted', timestamp: '2024-01-15', content: 'Submitted' },
 *     { icon: '👀', label: 'Review', timestamp: '2024-01-16', content: 'Under review' }
 *   ]}
 * />
 */

/**
 * NotificationItem - Single notification
 * 
 * @prop {Object} notification - Notification data
 * @prop {function} onRead - Mark read handler
 * @prop {function} onDelete - Delete handler
 * 
 * @example
 * <NotificationItem
 *   notification={{
 *     id: '1',
 *     title: 'Grievance Updated',
 *     message: 'Your grievance has been approved',
 *     icon: '✅',
 *     timestamp: '5 min ago',
 *     read: false
 *   }}
 *   onRead={(id) => markAsRead(id)}
 *   onDelete={(id) => deleteNotification(id)}
 * />
 */

/**
 * AvatarStack - Multiple avatars
 * 
 * @prop {Array} avatars - Avatar objects [{name, initials}]
 * @prop {number} max - Max avatars to show (default 3)
 * @prop {string} size - sm|md|lg
 * 
 * @example
 * <AvatarStack
 *   avatars={[
 *     { name: 'John Doe', initials: 'JD' },
 *     { name: 'Jane Smith', initials: 'JS' },
 *     { name: 'Mike Johnson', initials: 'MJ' }
 *   ]}
 *   max={3}
 *   size="md"
 * />
 */

/**
 * SLATimer - SLA deadline display
 * 
 * @prop {string|Date} deadline - Deadline timestamp
 * @prop {string} severity - medium|high
 * 
 * @example
 * <SLATimer deadline="2024-01-20T15:30:00" severity="high" />
 */

/**
 * SkeletonLoader - Loading skeleton
 * 
 * @prop {number} count - Number of skeletons
 * @prop {string} type - card|table
 * 
 * @example
 * {loading ? <SkeletonLoader count={4} type="card" /> : <Content />}
 */

/**
 * CategoryBadge - Category display
 * 
 * @prop {string} category - Category name
 * @prop {number} count - Optional count
 * 
 * @example
 * <CategoryBadge category="Infrastructure" count={45} />
 */

/**
 * StatComparison - Stat change display
 * 
 * @prop {number} current - Current value
 * @prop {number} previous - Previous value
 * @prop {string} label - Stat label
 * @prop {string} unit - Unit (optional)
 * 
 * @example
 * <StatComparison
 *   current={1243}
 *   previous={1100}
 *   label="Total Grievances"
 *   unit=""
 * />
 */

// ============================================================================
// COMPLETE PAGE EXAMPLE
// ============================================================================

/**
 * EXAMPLE: Building a Grievance List Page
 */

/*
import { useState, useEffect } from 'react'
import { 
  FilterPanel,
  SkeletonLoader,
  EmptyState,
  StatusBadge,
  Badge,
  Button 
} from '../components'

export default function GrievanceListExample() {
  const [grievances, setGrievances] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({})
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    loadGrievances()
  }, [filters])

  const loadGrievances = async () => {
    try {
      setLoading(true)
      // Fetch data from API
      const data = await fetchGrievances(filters)
      setGrievances(data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar */}
      <div className="lg:sticky lg:top-20 h-fit">
        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
          categories={['Infrastructure', 'Water', 'Safety']}
          departments={['Public Works', 'Health', 'Education']}
        />
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3 space-y-6">
        <h1 className="text-2xl font-bold text-white">My Grievances</h1>

        {loading ? (
          <SkeletonLoader count={4} type="card" />
        ) : grievances.length > 0 ? (
          grievances.map(g => (
            <div key={g.id} className="..." onClick={() => setExpandedId(...)}>
              {/* Card content */}
              <div className="flex items-start gap-4">
                <div className="font-bold text-lg">{g.priority}%</div>
                <div className="flex-1">
                  <h3>{g.title}</h3>
                  <div className="flex gap-2 mt-2">
                    <StatusBadge status={g.status} />
                    <Badge variant="info">{g.category}</Badge>
                  </div>
                </div>
              </div>
              
              {expandedId === g.id && (
                <div className="mt-4 pt-4 border-t">
                  {/* Expanded content */}
                </div>
              )}
            </div>
          ))
        ) : (
          <EmptyState
            icon="📭"
            title="No grievances"
            description="Try adjusting your filters"
          />
        )}
      </div>
    </div>
  )
}
*/

// ============================================================================
// IMPORT EXAMPLES
// ============================================================================

// Import specific components
// import { StatCard, Badge, Button } from '../components/UIComponents'

// Import from index (recommended)
// import { StatCard, Badge, Button, DataTable, Toast, PetitionCard } from '../components'

// ============================================================================
// STYLING REFERENCE
// ============================================================================

// All components use dark theme with:
// - Navy backgrounds: #0A0F1E, #111827, #1A2235
// - Borders: #1E2D45, #2A3E5F
// - Text: white, #gray-400
// - Accents: #F59E0B (amber), #F97316 (orange), #3B82F6 (blue), #10B981 (emerald)
// - Status colors:
//   - Red #EF4444: High priority, Escalated, Errors
//   - Orange #F97316: Medium priority, In Progress
//   - Amber #F59E0B: Low priority, Warnings
//   - Emerald #10B981: Resolved, Success

// ============================================================================
// ADVANCED PATTERNS
// ============================================================================

// Pattern 1: Loading states
// {loading ? <SkeletonLoader count={4} /> : <DataTable data={data} />}

// Pattern 2: Error handling
// {error && <EmptyState icon="⚠️" title="Error" description={error} />}

// Pattern 3: Empty states
// {data.length === 0 && <EmptyState icon="📭" title="No data" />}

// Pattern 4: Toast notifications
// After action: <Toast message="Saved!" type="success" onClose={...} />

// Pattern 5: Confirmation dialogs
// <ConfirmDialog isOpen={deleteOpen} onConfirm={deleteItem} danger />

// Pattern 6: Multi-step forms
// Wrap content in <MultiStepForm> with step indicators

// Pattern 7: Search modals
// Global search: <SearchSpotlight isOpen={cmdK} items={searchItems} />

// Pattern 8: Filtered lists
// Combine: <FilterPanel> + data filtering + <DataTable>
