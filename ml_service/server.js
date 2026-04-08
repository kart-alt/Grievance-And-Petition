const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// simple mock predict endpoint
app.post('/predict', (req, res) => {
  const text = (req.body.text || req.body.description || '').toString();
  const resp = {
    category: 'Infrastructure',
    priority: text.toLowerCase().includes('urgent') ? 'high' : 'medium',
    sentiment: text.toLowerCase().includes('not') ? 'negative' : 'neutral'
  };
  res.json({ source: 'ml_service_mock', ...resp });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`ML mock service listening ${PORT}`));
