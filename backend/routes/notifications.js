const express = require('express');
const router = express.Router();
const jwtAuth = require('../middleware/jwtAuth');
const requireRole = require('../middleware/requireRole');
const User = require('../models/user');
const Notification = require('../models/notification');
const { sendNotification } = require('../utils/notifications');

// Get current user's notifications
router.get('/', jwtAuth, async (req, res) => {
  try {
    const userId = req.user.id;
    const notifications = await Notification.find({ user_id: userId, deleted: false })
      .sort({ created_at: -1 })
      .limit(50)
      .lean()
      .exec();
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get unread count
router.get('/count/unread', jwtAuth, async (req, res) => {
  try {
    const userId = req.user.id;
    const count = await Notification.countDocuments({ user_id: userId, read_status: false, deleted: false });
    res.json({ unread: count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark notification as read
router.post('/:id/read', jwtAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const n = await Notification.findByIdAndUpdate(
      id,
      { read_status: true, 'channels.inApp.read': true, 'channels.inApp.readAt': new Date() },
      { new: true }
    );
    if (!n) return res.status(404).json({ error: 'not found' });
    if (n.user_id.toString() !== userId) return res.status(403).json({ error: 'forbidden' });
    res.json(n);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete notification
router.delete('/:id', jwtAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const n = await Notification.findByIdAndUpdate(id, { deleted: true }, { new: true });
    if (!n) return res.status(404).json({ error: 'not found' });
    if (n.user_id.toString() !== userId) return res.status(403).json({ error: 'forbidden' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark all notifications as read
router.post('/mark-all-read', jwtAuth, async (req, res) => {
  try {
    const userId = req.user.id;
    await Notification.updateMany(
      { user_id: userId, read_status: false, deleted: false },
      { read_status: true, 'channels.inApp.read': true, 'channels.inApp.readAt': new Date() }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin broadcast: send notification to all users or filter by role/department
router.post('/broadcast', requireRole(['admin']), async (req, res) => {
  try {
    const { message, role, department } = req.body;
    const filter = {};
    if (role) filter.role = role;
    if (department) filter.department = department;
    const users = await User.find(filter).lean().exec();
    const promises = users.map(u => sendNotification(u._id, message, 'system'));
    await Promise.allSettled(promises);
    res.json({ sent: users.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
