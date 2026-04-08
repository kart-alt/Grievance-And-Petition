const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema({
  // What was changed
  resourceType: {
    type: String,
    enum: ['Grievance', 'Petition', 'User', 'Notification'],
    required: [true, 'Resource type is required']
  },
  resourceId: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, 'Resource ID is required']
  },
  
  // Who made the change
  actorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Actor ID is required']
  },
  actorRole: {
    type: String,
    enum: ['admin', 'officer', 'user', 'system'],
    default: 'user'
  },
  
  // Action performed
  action: {
    type: String,
    enum: ['create', 'read', 'update', 'delete', 'assign', 'resolve', 'escalate', 'export'],
    required: [true, 'Action is required']
  },
  
  // Details of the change
  changes: {
    type: mongoose.Schema.Types.Mixed, // Flexible schema for different changes
    default: {}
  },
  previousValues: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  newValues: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  
  // Specific field that was changed
  fieldName: String,
  oldValue: mongoose.Schema.Types.Mixed,
  newValue: mongoose.Schema.Types.Mixed,
  
  // Context information
  ipAddress: String,
  userAgent: String,
  reason: String, // Why the change was made (especially for manual overrides)
  
  status: {
    type: String,
    enum: ['success', 'failed', 'partial'],
    default: 'success'
  },
  errorMessage: String,
  
  // Sensitive Info Flag
  isSensitive: {
    type: Boolean,
    default: false
  },
  
  // Compliance tracking
  requiresApproval: {
    type: Boolean,
    default: false
  },
  approvedBy: mongoose.Schema.Types.ObjectId,
  approvedAt: Date,
  
  // Timestamps
  timestamp: { type: Date, default: Date.now, immutable: true },
  created_at: { type: Date, default: Date.now, immutable: true }
}, { timestamps: false });

// Indexes for audit trail queries
AuditLogSchema.index({ resourceType: 1, resourceId: 1, timestamp: -1 });
AuditLogSchema.index({ actorId: 1, timestamp: -1 });
AuditLogSchema.index({ action: 1, timestamp: -1 });
AuditLogSchema.index({ resourceId: 1 });
AuditLogSchema.index({ timestamp: -1 });
AuditLogSchema.index({ isSensitive: 1 });
AuditLogSchema.index({ resourceType: 1 });

// Virtual for easy reference
AuditLogSchema.virtual('resourceLink').get(function() {
  return `${this.resourceType}/${this.resourceId}`;
});

module.exports = mongoose.model('AuditLog', AuditLogSchema);