// Export all models for easy access
const User = require('./user');
const Grievance = require('./grievance');
const Petition = require('./petition');
const Notification = require('./notification');
const Signature = require('./signature');
const AuditLog = require('./auditLog');

module.exports = {
  User,
  Grievance,
  Petition,
  Notification,
  Signature,
  AuditLog
};
