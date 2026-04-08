const express = require('express');
const router = express.Router();
const axios = require('axios');

// Proxy to ML microservice if available, else return mock prediction
router.post('/predict', async (req, res) => {
  try {
    const payload = req.body;
    const ML_URL = process.env.ML_SERVICE_URL || 'http://ml_service:5000/predict';
    try {
      const r = await axios.post(ML_URL, payload, { timeout: 2000 });
      return res.json(r.data);
    } catch (err) {
      // fallback mock
      const text = (payload.text || payload.description || '') + '';
      const mock = {
        category: 'Infrastructure',
        priority: text.toLowerCase().includes('urgent') ? 'high' : 'medium',
        sentiment: text.toLowerCase().includes('not') ? 'negative' : 'neutral'
      };
      return res.json({ source: 'mock', ...mock });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
