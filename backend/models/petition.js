const mongoose = require('mongoose');

const PetitionSchema = new mongoose.Schema({
  // Creator Info
  user_id: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  
  // Petition Content
  title: { 
    type: String, 
    required: [true, 'Title is required'],
    trim: true,
    minlength: [10, 'Title must be at least 10 characters'],
    maxlength: [300, 'Title cannot exceed 300 characters']
  },
  description: { 
    type: String, 
    required: [true, 'Description is required'],
    minlength: [50, 'Description must be at least 50 characters'],
    maxlength: [5000, 'Description cannot exceed 5000 characters']
  },
  background: String, // Why this matters
  successStatement: String, // What success looks like
  
  // Classification
  category: {
    type: String,
    enum: ['Policy Change', 'Infrastructure', 'Rights', 'Public Service', 'Environment', 'Safety', 'Other'],
    default: 'Other'
  },
  tags: [String],
  
  // Signature Tracking
  signatures: [mongoose.Schema.Types.ObjectId],
  signatureCount: {
    type: Number,
    default: 0
  },
  target_signatures: { 
    type: Number, 
    default: 1000,
    min: [10, 'Target must be at least 10'],
    max: [1000000, 'Target cannot exceed 1,000,000']
  },
  percentComplete: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  
  // Status & Timeline
  status: { 
    type: String,
    enum: ['Open', 'In Review', 'Acknowledged', 'In Progress', 'Actioned', 'Rejected', 'Closed'],
    default: 'Open'
  },
  statusHistory: [{
    status: String,
    changedAt: { type: Date, default: Date.now },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reason: String
  }],
  
  // Milestones
  milestones: [{
    signatures: { type: Number },
    achieved: { type: Boolean, default: false },
    achievedAt: { type: Date }
  }],
  
  // Admin Response
  adminResponse: {
    respondedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    response: String,
    respondedAt: Date
  },
  
  // Visibility & Sharing
  isPublic: { type: Boolean, default: true },
  viewCount: { type: Number, default: 0 },
  shareCount: { type: Number, default: 0 },
  
  // Deadlines
  expiresAt: Date,
  isExpired: { type: Boolean, default: false },
  
  // Timestamps
  created_at: { type: Date, default: Date.now, immutable: true },
  updated_at: { type: Date, default: Date.now },
  deleted_at: { type: Date, default: null }
}, { timestamps: true });

// Indexes
PetitionSchema.index({ user_id: 1 });
PetitionSchema.index({ status: 1 });
PetitionSchema.index({ category: 1 });
PetitionSchema.index({ created_at: -1 });
PetitionSchema.index({ signatureCount: -1 }); // For trending
PetitionSchema.index({ isPublic: 1, status: 1 }); // For public listing

// Pre-save middleware
PetitionSchema.pre('save', function(next) {
  this.updated_at = new Date();
  // Calculate percentage complete
  this.percentComplete = Math.min(100, Math.round((this.signatureCount / this.target_signatures) * 100));
  // Check if expired
  if (this.expiresAt && new Date() > this.expiresAt) {
    this.isExpired = true;
    if (this.status === 'Open') this.status = 'Closed';
  }
  next();
});

module.exports = mongoose.model('Petition', PetitionSchema);
