const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  // Basic Info
  name: { 
    type: String, 
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email']
  },
  passwordHash: { 
    type: String, 
    required: [true, 'Password is required'],
    minlength: 6,
    select: false // Don't return password in queries by default
  },
  phone: { 
    type: String,
    match: [/^[\d\+\-\s()]{7,}$/, 'Please enter a valid phone number']
  },
  
  // Role & Department
  role: { 
    type: String, 
    enum: {
      values: ['admin', 'officer', 'user'],
      message: 'Role must be admin, officer, or user'
    },
    default: 'user'
  },
  department: { 
    type: String,
    enum: [
      'Admin', 'Culture', 'Education', 'Environment', 'Gas Board',
      'Health', 'Police', 'Power Supply', 'Public Works', 'Sanitation',
      'Social Welfare', 'Traffic', 'Transport', 'Water Board'
    ]
  },
  
  // Officer specific
  assignedCategories: [{
    type: String,
    default: []
  }],
  grievancesAssigned: {
    type: Number,
    default: 0
  },
  grievancesResolved: {
    type: Number,
    default: 0
  },
  avgResolutionTime: {
    type: Number, // in hours
    default: 0
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: Date,
  
  // Notification Preferences
  preferences: {
    emailNotifications: { type: Boolean, default: true },
    smsNotifications: { type: Boolean, default: false },
    inAppNotifications: { type: Boolean, default: true }
  },
  
  // Timestamps
  created_at: { type: Date, default: Date.now, immutable: true },
  updated_at: { type: Date, default: Date.now },
  deleted_at: { type: Date, default: null }
}, { timestamps: true });

// Indexes for performance
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ department: 1 });
UserSchema.index({ created_at: -1 });

// Pre-save middleware to update updated_at
UserSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

module.exports = mongoose.model('User', UserSchema);
