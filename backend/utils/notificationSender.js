const sgMail = require('@sendgrid/mail');
const twilio = require('twilio');
const User = require('../models/user');

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || '';
const SENDGRID_FROM = process.env.SENDGRID_FROM || 'no-reply@example.com';
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID || '';
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN || '';
const TWILIO_FROM = process.env.TWILIO_FROM || '';

if (SENDGRID_API_KEY) {
  try { sgMail.setApiKey(SENDGRID_API_KEY); } catch (e) { console.warn('sendgrid init failed', e.message) }
}

let twilioClient = null;
if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN) {
  try { twilioClient = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN); } catch (e) { console.warn('twilio init failed', e.message) }
}

async function sendViaProviders(userId, message, type='info'){
  // fetch user (in case we have email/phone)
  const user = await User.findById(userId).lean().exec().catch(()=>null);
  // send email
  if (SENDGRID_API_KEY && user && user.email) {
    const msg = { to: user.email, from: SENDGRID_FROM, subject: `Notification: ${type}`, text: message, html: `<p>${message}</p>` };
    await sgMail.send(msg);
  }
  // send SMS
  if (twilioClient && user && user.phone) {
    await twilioClient.messages.create({ body: message, from: TWILIO_FROM, to: user.phone });
  }
}

module.exports = { sendViaProviders };
