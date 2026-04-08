const Queue = require('bull');
const { sendViaProviders } = require('../utils/notificationSender');
const Notification = require('../models/notification');

const REDIS_URL = process.env.REDIS_URL || process.env.REDIS || 'redis://redis:6379';

const notificationQueue = new Queue('notifications', REDIS_URL);

notificationQueue.process(async (job) => {
  const { userId, message, type, notificationId } = job.data;
  try {
    await sendViaProviders(userId, message, type);
    if (notificationId) {
      await Notification.findByIdAndUpdate(notificationId, { sent: true }).catch(()=>{});
    }
    return Promise.resolve();
  } catch (err) {
    console.error('notification worker error', err && err.message);
    throw err;
  }
});

notificationQueue.on('failed', async (job, err) => {
  console.error('notification job failed', job.id, err && err.message);
  try {
    if (job.data && job.data.notificationId) {
      await Notification.findByIdAndUpdate(job.data.notificationId, { failed: true, failureReason: err && err.message }).catch(()=>{});
    }
  } catch(e){ console.error('update failed flag error', e && e.message) }
});

notificationQueue.on('completed', async (job) => {
  try {
    if (job.data && job.data.notificationId) {
      await Notification.findByIdAndUpdate(job.data.notificationId, { sent: true, failed: false }).catch(()=>{});
    }
  } catch(e){ /* ignore */ }
});

module.exports = notificationQueue;
