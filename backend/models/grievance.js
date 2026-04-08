const mongoose = require('mongoose');

const GrievanceSchema = new mongoose.Schema({
  // Submitter Info
  user_id: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  
  // Grievance Content
  title: { 
    type: String, 
    required: [true, 'Title is required'],
    trim: true,
    minlength: [5, 'Title must be at least 5 characters'],
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: { 
    type: String, 
    required: [true, 'Description is required'],
    minlength: [20, 'Description must be at least 20 characters'],
    maxlength: [5000, 'Description cannot exceed 5000 characters']
  },
  
  // ML Predictions (from ML service)
  mlPredictions: {
    category: {
      predicted: { type: String, default: null },
      confidence: { type: Number, default: 0, min: 0, max: 1 },
      correct: { type: Boolean, default: null } // For feedback
    },
    priority: {
      predicted: { type: String, default: null },
      confidence: { type: Number, default: 0, min: 0, max: 1 },
      correct: { type: Boolean, default: null }
    },
    sentiment: {
      predicted: { type: String, default: null },
      confidence: { type: Number, default: 0, min: 0, max: 1 }
    },
    department: {
      predicted: { type: String, default: null },
      confidence: { type: Number, default: 0, min: 0, max: 1 }
    },
    duplicateScore: {
      hasDuplicates: { type: Boolean, default: false },
      similarGrievances: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Grievance' }],
      maxSimilarity: { type: Number, default: 0 }
    }
  },
  
  // Officer Assignments
  category: { 
    type: String,
    enum: [
      'Environment', 'Infrastructure', 'Public Safety', 'Public Service',
      'Public Works', 'Sanitation', 'Transportation', 'Utilities'
    ],
    default: null
  },
  priority: { 
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  sentiment: { 
    type: String,
    enum: ['positive', 'neutral', 'negative', 'very_negative'],
    default: null
  },
  department: {
    type: String,
    enum: [
      'Admin', 'Culture', 'Education', 'Environment', 'Gas Board',
      'Health', 'Police', 'Power Supply', 'Public Works', 'Sanitation',
      'Social Welfare', 'Traffic', 'Transport', 'Water Board'
    ],
    default: null
  },
  
  // Status & Assignment
  status: { 
    type: String,
    enum: ['Submitted', 'Under Review', 'In Progress', 'On Hold', 'Resolved', 'Rejected'],
    default: 'Submitted'
  },
  assigned_to: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  assigned_at: Date,
  
  // Resolution
  resolution_summary: String,
  resolved_at: Date,
  resolution_time_hours: Number,
  satisfaction_rating: {
    type: Number,
    min: 1,
    max: 5,
    default: null
  },
  
  // Attachments & Files
  attachments: [{
    filename: String,
    mimetype: String,
    size: Number,
    uploadedAt: { type: Date, default: Date.now }
  }],
  
  // SLA Tracking
  sla: {
    targetResolutionDate: Date,
    daysDue: Number,
    breached: { type: Boolean, default: false },
    breachedOn: Date
  },
  
  // Audit & Tracking
  location: {
    area: String,
    city: String,
    coordinates: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: [Number] // [longitude, latitude]
    }
  },
  
  // Timestamps
  created_at: { type: Date, default: Date.now, immutable: true },
  updated_at: { type: Date, default: Date.now },
  deleted_at: { type: Date, default: null },
  
  // Metadata
  tags: [String],
  relatedGrievances: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Grievance' }]
}, { timestamps: true });

// Indexes for performance
GrievanceSchema.index({ user_id: 1 });
GrievanceSchema.index({ status: 1 });
GrievanceSchema.index({ assigned_to: 1 });
GrievanceSchema.index({ category: 1 });
GrievanceSchema.index({ priority: 1 });
GrievanceSchema.index({ department: 1 });
GrievanceSchema.index({ created_at: -1 });
// Geospatial index removed - can be added later when location data is provided
GrievanceSchema.index({ tags: 1 });

// Pre-save middleware
GrievanceSchema.pre('save', function(next) {
  this.updated_at = new Date();
  // Calculate resolution time if resolved
  if (this.status === 'Resolved' && this.resolved_at && !this.resolution_time_hours) {
    const hours = (this.resolved_at - this.created_at) / (1000 * 60 * 60);
    this.resolution_time_hours = Math.round(hours);
  }
  next();
});

module.exports = mongoose.model('Grievance', GrievanceSchema);
