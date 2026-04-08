const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const grievancesRouter = require('./routes/grievances');
const petitionsRouter = require('./routes/petitions');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// JWT auth middleware (decode token if present)
const jwtAuth = require('./middleware/jwtAuth');
app.use(jwtAuth);

// mount auth routes
const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);

// ml proxy
const mlRouter = require('./routes/ml');
app.use('/api/ml', mlRouter);

// notifications routes
const notificationsRouter = require('./routes/notifications');
app.use('/api/notifications', notificationsRouter);
const notificationsAdminRouter = require('./routes/notifications_admin');
app.use('/api/notifications-admin', notificationsAdminRouter);

// Bull Board (queue UI)
try {
  const { createBullBoard } = require('bull-board');
  const { BullAdapter } = require('bull-board/bullAdapter');
  const notificationQueue = require('./queues/notificationQueue');
  const { router: bullBoardRouter } = createBullBoard({ queues: [ new BullAdapter(notificationQueue) ] });
  const requireRole = require('./middleware/requireRole');
  app.use('/admin/queues', (req,res,next)=>{
    // simple role check: expect admin token
    const user = req.user || {};
    if (!user.id || (user.role !== 'admin' && user.role !== 'officer')) return res.status(403).send('forbidden');
    next();
  }, bullBoardRouter);
} catch (e) {
  console.warn('bull-board not available', e && e.message);
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/grievances', grievancesRouter);
app.use('/api/petitions', petitionsRouter);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/grievance';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
}).catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});
