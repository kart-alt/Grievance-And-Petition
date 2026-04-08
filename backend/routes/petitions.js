const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { Petition, Signature, AuditLog } = require('../models');

/**
 * POST /api/petitions
 * Create a new petition
 */
router.post('/', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'authentication required' });
    }

    const { title, description, background, successStatement, category, target_signatures, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const petition = await Petition.create({
      user_id: req.user.id,
      title,
      description,
      background: background || '',
      successStatement: successStatement || '',
      category: category || null,
      target_signatures: target_signatures || 1000,
      tags: tags || [],
      status: 'Open'
    });

    // Create audit log
    await AuditLog.create({
      actorId: req.user.id,
      action: 'create',
      resourceType: 'Petition',
      resourceId: petition._id,
      changes: { status: 'created' }
    });

    res.status(201).json(petition);
  } catch (err) {
    console.error('Petition creation error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/petitions
 * List petitions with filters and pagination
 */
router.get('/', async (req, res) => {
  try {
    const { status, category, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (category) filter.category = category;

    const pageNum = parseInt(page) || 1;
    const limitNum = Math.min(parseInt(limit) || 20, 100);
    const skip = (pageNum - 1) * limitNum;

    const [petitions, total] = await Promise.all([
      Petition.find(filter)
        .populate('user_id', 'name email')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limitNum),
      Petition.countDocuments(filter)
    ]);

    res.json({
      petitions,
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
 * GET /api/petitions/:id
 * Get single petition with signature count and progress
 */
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid petition ID' });
    }

    const petition = await Petition.findById(req.params.id)
      .populate('user_id', 'name email');

    if (!petition) {
      return res.status(404).json({ error: 'Petition not found' });
    }

    // Get signature count
    const signatureCount = await Signature.countDocuments({ 
      petition_id: petition._id, 
      verified: true 
    });

    const response = {
      ...petition.toObject(),
      current_signatures: signatureCount,
      progress_percent: Math.round((signatureCount / petition.target_signatures) * 100)
    };

    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * PATCH /api/petitions/:id
 * Update petition (admin/owner only)
 */
router.patch('/:id', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'authentication required' });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid petition ID' });
    }

    const petition = await Petition.findById(req.params.id);
    if (!petition) {
      return res.status(404).json({ error: 'Petition not found' });
    }

    // Authorization: admin or owner
    const isOwner = req.user.id === petition.user_id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized to update this petition' });
    }

    const allowedUpdates = ['status', 'successStatement', 'tags'];
    const updates = {};
    const changes = {};

    allowedUpdates.forEach(field => {
      if (field in req.body) {
        const oldValue = petition[field];
        const newValue = req.body[field];
        updates[field] = newValue;
        changes[field] = { old: oldValue, new: newValue };
      }
    });

    Object.assign(petition, updates);
    await petition.save();

    // Create audit log
    await AuditLog.create({
      actorId: req.user.id,
      action: 'update',
      resourceType: 'Petition',
      resourceId: petition._id,
      changes
    });

    res.json(petition);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * DELETE /api/petitions/:id
 * Delete petition (admin/owner only)
 */
router.delete('/:id', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'authentication required' });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid petition ID' });
    }

    const petition = await Petition.findById(req.params.id);
    if (!petition) {
      return res.status(404).json({ error: 'Petition not found' });
    }

    // Only admin or owner
    const isOwner = req.user.id === petition.user_id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Petition.findByIdAndDelete(req.params.id);

    // Create audit log
    await AuditLog.create({
      actorId: req.user.id,
      action: 'delete',
      resourceType: 'Petition',
      resourceId: petition._id,
      changes: { deleted: true }
    });

    res.json({ message: 'Petition deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /api/petitions/:id/sign
 * Sign a petition
 */
router.post('/:id/sign', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid petition ID' });
    }

    const petition = await Petition.findById(req.params.id);
    if (!petition) {
      return res.status(404).json({ error: 'Petition not found' });
    }

    if (petition.status !== 'Open') {
      return res.status(400).json({ error: 'Petition is no longer open for signatures' });
    }

    const { user_id, email, full_name } = req.body;
    const signerId = user_id || (req.user && req.user.id) || null;

    // Track IP address for fraud detection
    const clientIp = req.ip || req.connection.remoteAddress;

    // Check for duplicate signatures from same email
    const existingSignature = await Signature.findOne({
      petition_id: req.params.id,
      $or: [
        { email: email },
        { user_id: signerId }
      ]
    });

    if (existingSignature) {
      return res.status(400).json({ error: 'You have already signed this petition' });
    }

    // Create signature
    const signature = await Signature.create({
      petition_id: req.params.id,
      user_id: signerId,
      email: email || (req.user && req.user.email) || null,
      full_name: full_name || (req.user && req.user.name) || null,
      ip_address: clientIp,
      verified: !!signerId // Auto-verify if user is logged in
    });

    // Update petition signature count
    const signatureCount = await Signature.countDocuments({ 
      petition_id: petition._id, 
      verified: true 
    });

    // Check milestone achievements
    try {
      const { sendNotification } = require('../utils/notifications');

      if (signatureCount >= petition.target_signatures) {
        petition.status = 'Target Reached';
        await petition.save();
        
        sendNotification(petition.user_id, 
          `Your petition "${petition.title}" has reached its target of ${petition.target_signatures} signatures!`, 
          'achievement');
      } else if (signatureCount % 100 === 0) {
        sendNotification(petition.user_id, 
          `Your petition "${petition.title}" reached ${signatureCount} signatures.`, 
          'milestone');
      }
    } catch (err) {
      console.error('Notification error:', err.message);
    }

    res.status(201).json({
      signature,
      petition_progress: {
        current_signatures: signatureCount,
        target_signatures: petition.target_signatures,
        progress_percent: Math.round((signatureCount / petition.target_signatures) * 100)
      }
    });
  } catch (err) {
    console.error('Signature creation error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/petitions/:id/signatures
 * Get list of verified signatures for a petition
 */
router.get('/:id/signatures', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid petition ID' });
    }

    const { page = 1, limit = 50 } = req.query;

    const pageNum = parseInt(page) || 1;
    const limitNum = Math.min(parseInt(limit) || 50, 100);
    const skip = (pageNum - 1) * limitNum;

    const [signatures, total] = await Promise.all([
      Signature.find({ 
        petition_id: req.params.id, 
        verified: true 
      })
        .select('full_name email signed_at')
        .sort({ signed_at: -1 })
        .skip(skip)
        .limit(limitNum),
      Signature.countDocuments({ 
        petition_id: req.params.id, 
        verified: true 
      })
    ]);

    res.json({
      signatures,
      pagination: {
        current_page: pageNum,
        total_pages: Math.ceil(total / limitNum),
        total_signatures: total,
        per_page: limitNum
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /api/petitions/:id/verify-signature/:signatureId
 * Verify email signature (admin only)
 */
router.post('/:id/verify-signature/:signatureId', async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can verify signatures' });
    }

    const signature = await Signature.findById(req.params.signatureId);
    if (!signature) {
      return res.status(404).json({ error: 'Signature not found' });
    }

    signature.verified = true;
    await signature.save();

    res.json({ message: 'Signature verified successfully', signature });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
