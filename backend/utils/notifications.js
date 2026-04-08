const Notification = require('../models/notification');
const notificationQueue = require('../queues/notificationQueue');
const { sendViaProviders } = require('./notificationSender');

async function sendNotification(userId, message, type='system', title=null){
  // Use message as title if not provided
  const notifTitle = title || (typeof message === 'string' ? message.substring(0, 100) : 'Notification');
  
  // persist notification
  const n = await Notification.create({ 
    user_id: userId, 
    title: notifTitle,
    message, 
    type,
    'channels.inApp.sent': true,
    'channels.inApp.sentAt': new Date()
  });
  try {
    // try immediate send
    await sendViaProviders(userId, message, type);
    // mark as sent
    await Notification.findByIdAndUpdate(n._id, { 'channels.email.sent': true, 'channels.email.sentAt': new Date() }).catch(()=>{});
    return n;
  } catch (err) {
    // enqueue for retry
    try {
      await notificationQueue.add({ userId, message, type, notificationId: n._id }, { attempts: 5, backoff: { type: 'exponential', delay: 60000 } });
    } catch (qerr) { console.error('enqueue failed', qerr && qerr.message) }
    console.error('sendNotification immediate send failed, queued', err && err.message);
    return n;
  }
}

module.exports = { sendNotification };
