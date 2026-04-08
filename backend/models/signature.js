const mongoose = require('mongoose');

const SignatureSchema = new mongoose.Schema({
  // Signer Info
  user_id: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  
  // Petition Reference
  petition_id: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Petition',
    required: [true, 'Petition ID is required']
  },
  
  // Signature Details
  name: { 
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: { 
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    match: [/^[\d\+\-\s()]{7,}$/, 'Please enter a valid phone number']
  },
  
  // Location (optional)
  location: String,
  
  // Comment (optional)
  comment: {
    type: String,
    maxlength: 500
  },
  
  // Verification
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  verificationTokenExpiry: Date,
  verifiedAt: Date,
  
  // IP & Device Info (for fraud detection)
  ipAddress: String,
  userAgent: String,
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'verified', 'flagged'],
    default: 'pending'
  },
  
  // Timestamps
  signed_at: { type: Date, default: Date.now, immutable: true },
  created_at: { type: Date, default: Date.now, immutable: true },
  deleted_at: Date
}, { timestamps: false });

// Indexes
SignatureSchema.index({ petition_id: 1, created_at: -1 });
SignatureSchema.index({ user_id: 1 });
SignatureSchema.index({ email: 1 });
SignatureSchema.index({ status: 1 });
SignatureSchema.index({ petition_id: 1, email: 1 }, { unique: true }); // Prevent duplicate signatures

module.exports = mongoose.model('Signature', SignatureSchema);