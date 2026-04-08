const express = require('express');
const router = express.Router();
const requireRole = require('../middleware/requireRole');
const Notification = require('../models/notification');
const notificationQueue = require('../queues/notificationQueue');

// list failed notifications
router.get('/failed', requireRole(['admin']), async (req, res) => {
  try {
    const items = await Notification.find({ failed: true }).sort({ created_at: -1 }).lean().exec();
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }) }
});

// retry a failed notification by id
router.post('/retry/:id', requireRole(['admin']), async (req, res) => {
  try {
    const id = req.params.id;
    const n = await Notification.findById(id).lean().exec();
    if (!n) return res.status(404).json({ error: 'not found' });
    // enqueue again
    await notificationQueue.add({ userId: n.user_id, message: n.message, type: n.type, notificationId: n._id }, { attempts: 5, backoff: { type: 'exponential', delay: 60000 } });
    // clear failed flag
    await Notification.findByIdAndUpdate(id, { failed: false, failureReason: null }).catch(()=>{});
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }) }
});

module.exports = router;
