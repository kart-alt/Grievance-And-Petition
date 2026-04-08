const express = require('express');
const router = express.Router();
const axios = require('axios');
const mongoose = require('mongoose');
const { Grievance, AuditLog } = require('../models');
const requireRole = require('../middleware/requireRole');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://127.0.0.1:8000';

/**
 * POST /api/grievances
 * Create a new grievance and call ML service for predictions
 */
router.post('/', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'authentication required' });
    }

    const { title, description, location, attachments } = req.body;

    // Validate required fields
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    // Check for duplicates via ML service
    let duplicates = { hasDuplicates: false, similarGrievances: [], maxSimilarity: 0 };
    try {
      const dupResponse = await axios.post(`${ML_SERVICE_URL}/find-duplicates`, {
        text: `${title} ${description}`
      }, { timeout: 5000 });
      if (dupResponse.data && dupResponse.data.similar_grievances) {
        duplicates.maxSimilarity = dupResponse.data.max_similarity || 0;
        // If similarity > 80%, flag as potential duplicate
        if (duplicates.maxSimilarity > 0.8) {
          duplicates.hasDuplicates = true;
        }
      }
    } catch (err) {
      console.warn('ML duplicate check failed:', err.message);
    }

    // Get ML predictions
    let mlPredictions = {
      category: { predicted: null, confidence: 0 },
      priority: { predicted: null, confidence: 0 },
      sentiment: { predicted: null, confidence: 0 },
      department: { predicted: null, confidence: 0 },
      duplicateScore: duplicates
    };

    try {
      const mlResponse = await axios.post(`${ML_SERVICE_URL}/predict`, {
        text: `${title} ${description}`
      }, { timeout: 5000 });

      if (mlResponse.data) {
        const pred = mlResponse.data;
        mlPredictions.category = {
          predicted: pred.category || null,
          confidence: pred.confidence?.category || 0
        };
        mlPredictions.priority = {
          predicted: pred.priority || null,
          confidence: pred.confidence?.priority || 0
        };
        mlPredictions.sentiment = {
          predicted: pred.sentiment || null,
          confidence: pred.confidence?.sentiment || 0
        };
        mlPredictions.department = {
          predicted: pred.department || null,
          confidence: pred.confidence?.department || 0
        };
      }
    } catch (err) {
      console.warn('ML prediction failed:', err.message);
    }

    // Create grievance with ML predictions
    const grievance = await Grievance.create({
      user_id: req.user.id,
      title,
      description,
      location: location || {},
      attachments: attachments || [],
      mlPredictions,
      status: 'Submitted',
      priority: mlPredictions.priority.predicted || 'medium',
      category: mlPredictions.category.predicted || null,
      sentiment: mlPredictions.sentiment.predicted || null,
      department: mlPredictions.department.predicted || null
    });

    // Create audit log
    await AuditLog.create({
      actorId: req.user.id,
      action: 'create',
      resourceType: 'Grievance',
      resourceId: grievance._id,
      changes: { status: 'created' }
    });

    res.status(201).json(grievance);
  } catch (err) {
    console.error('Grievance creation error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/grievances
 * List grievances with filters and pagination
 */
router.get('/', async (req, res) => {
  try {
    const { status, category, department, priority, page = 1, limit = 20 } = req.query;
    const filter = { deleted_at: null };

    if (status) filter.status = status;
    if (category) filter.category = category;
    if (department) filter.department = department;
    if (priority) filter.priority = priority;

    const pageNum = parseInt(page) || 1;
    const limitNum = Math.min(parseInt(limit) || 20, 100);
    const skip = (pageNum - 1) * limitNum;

    const [grievances, total] = await Promise.all([
      Grievance.find(filter)
        .populate('user_id', 'name email phone')
        .populate('assigned_to', 'name email department')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limitNum),
      Grievance.countDocuments(filter)
    ]);

    res.json({
      grievances,
      pagination: {
        current_page: pageNum,
        total_pages: Math.ceil(total / limitNum),
        total_items: total,
        per_page: limitNum
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/grievances/:id
 * Get single grievance with full details
 */
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid grievance ID' });
    }

    const grievance = await Grievance.findById(req.params.id)
      .populate('user_id', 'name email phone role')
      .populate('assigned_to', 'name email department')
      .populate('relatedGrievances', 'title status priority');

    if (!grievance) {
      return res.status(404).json({ error: 'Grievance not found' });
    }

    res.json(grievance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * PATCH /api/grievances/:id
 * Update grievance with audit logging
 */
router.patch('/:id', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'authentication required' });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid grievance ID' });
    }

    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) {
      return res.status(404).json({ error: 'Grievance not found' });
    }

    // Authorization: admin, officer, or owner
    const user = req.user;
    const isOwner = user.id === grievance.user_id.toString();
    const isAdmin = user.role === 'admin' || user.role === 'officer';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized to update this grievance' });
    }

    const allowedUpdates = ['status', 'priority', 'category', 'assigned_to', 'resolution_summary', 'satisfaction_rating'];
    const updates = {};
    const changes = {};

    allowedUpdates.forEach(field => {
      if (field in req.body) {
        const oldValue = grievance[field];
        const newValue = req.body[field];
        if (oldValue !== newValue) {
          updates[field] = newValue;
          changes[field] = { old: oldValue, new: newValue };
        }
      }
    });

    if (updates.status === 'Resolved') {
      updates.resolved_at = new Date();
      updates.resolution_time_hours = Math.round(
        (updates.resolved_at - grievance.created_at) / (1000 * 60 * 60)
      );
    }

    const prevAssigned = grievance.assigned_to;
    Object.assign(grievance, updates);
    await grievance.save();

    // Create audit log
    await AuditLog.create({
      actorId: req.user.id,
      action: 'update',
      resourceType: 'Grievance',
      resourceId: grievance._id,
      changes
    });

    // Send notifications
    try {
      const { sendNotification } = require('../utils/notifications');
      
      if (updates.status) {
        sendNotification(grievance.user_id, 
          `Your grievance "${grievance.title}" status changed to ${grievance.status}`, 
          'status_update');
      }

      if (updates.assigned_to && updates.assigned_to !== prevAssigned) {
        sendNotification(updates.assigned_to, 
          `You have been assigned grievance "${grievance.title}"`, 
          'assignment');
      }
    } catch (err) {
      console.error('Notification error:', err.message);
    }

    res.json(grievance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * DELETE /api/grievances/:id
 * Soft delete grievance
 */
router.delete('/:id', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'authentication required' });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid grievance ID' });
    }

    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) {
      return res.status(404).json({ error: 'Grievance not found' });
    }

    // Only admin or owner can delete
    const user = req.user;
    const isOwner = user.id === grievance.user_id.toString();
    const isAdmin = user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    grievance.deleted_at = new Date();
    await grievance.save();

    // Create audit log
    await AuditLog.create({
      actorId: req.user.id,
      action: 'delete',
      resourceType: 'Grievance',
      resourceId: grievance._id,
      changes: { deleted: true }
    });

    res.json({ message: 'Grievance deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /api/grievances/:id/feedback
 * Provide feedback on ML predictions for model improvement
 */
router.post('/:id/feedback', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'authentication required' });
    }

    const { category, priority, sentiment, department } = req.body;
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ error: 'Grievance not found' });
    }

    // Only owner or admin can provide feedback
    const isOwner = req.user.id === grievance.user_id.toString();
    const isAdmin = req.user.role === 'admin' || req.user.role === 'officer';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    // Mark ML predictions as correct/incorrect based on feedback
    if (category !== undefined) {
      grievance.mlPredictions.category.correct = (category === grievance.mlPredictions.category.predicted);
    }
    if (priority !== undefined) {
      grievance.mlPredictions.priority.correct = (priority === grievance.mlPredictions.priority.predicted);
    }

    await grievance.save();

    res.json({ message: 'Feedback recorded successfully', grievance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
