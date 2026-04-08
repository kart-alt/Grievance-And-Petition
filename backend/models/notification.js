const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  // Recipient
  user_id: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  
  // Content
  title: { 
    type: String,
    required: [true, 'Title is required']
  },
  message: { 
    type: String, 
    required: [true, 'Message is required'],
    maxlength: 500
  },
  description: String,
  
  // Type & Category
  type: { 
    type: String,
    enum: ['grievance', 'petition', 'system', 'admin', 'milestone'],
    default: 'system'
  },
  category: {
    type: String,
    enum: ['new_grievance', 'status_update', 'assignment', 'resolution', 'petition_milestone', 'petition_response'],
    default: 'status_update'
  },
  
  // Related Resources
  relatedResource: {
    resourceType: {
      type: String,
      enum: ['Grievance', 'Petition', 'User']
    },
    resourceId: mongoose.Schema.Types.ObjectId
  },
  
  // Delivery Status
  channels: {
    inApp: {
      sent: { type: Boolean, default: false },
      read: { type: Boolean, default: false },
      readAt: Date,
      sentAt: Date
    },
    email: {
      sent: { type: Boolean, default: false },
      failed: { type: Boolean, default: false },
      failureReason: String,
      sentAt: Date
    },
    sms: {
      sent: { type: Boolean, default: false },
      failed: { type: Boolean, default: false },
      failureReason: String,
      sentAt: Date
    }
  },
  
  // Priority
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  
  // Action Link
  actionUrl: String,
  actionText: String,
  
  // User Preferences
  read_status: { type: Boolean, default: false },
  archived: { type: Boolean, default: false },
  deleted: { type: Boolean, default: false },
  
  // Timestamps
  created_at: { type: Date, default: Date.now, immutable: true },
  expireAt: Date, // For automatic cleanup
  
  // Metadata
  retryCount: { type: Number, default: 0, max: 3 },
  lastRetried: Date
}, { timestamps: false, ttl: 'expireAt' }); // TTL index for auto-cleanup

// Indexes
NotificationSchema.index({ user_id: 1, created_at: -1 });
NotificationSchema.index({ user_id: 1, read_status: 1 });
NotificationSchema.index({ type: 1 });
NotificationSchema.index({ category: 1 });
NotificationSchema.index({ created_at: -1 });
NotificationSchema.index({ 'relatedResource.resourceId': 1 });
NotificationSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 }); // TTL index

module.exports = mongoose.model('Notification', NotificationSchema);
