const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from root directory
app.use(express.static(__dirname));

// Proxy endpoint for Assessed Values
app.get('/api/assessed-values', async (req, res) => {
  try {
    const { pin } = req.query;
    
    if (!pin) {
      return res.status(400).json({ error: 'PIN parameter is required' });
    }
    
    const url = `https://datacatalog.cookcountyil.gov/resource/uzyt-m557.json?pin=${pin}&$order=year DESC&$limit=1`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Cook County API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
    
  } catch (error) {
    console.error('Error fetching assessed values:', error);
    res.status(500).json({ error: 'Failed to fetch assessed values', details: error.message });
  }
});

// Proxy endpoint for Commercial Valuation Data
app.get('/api/commercial-valuation', async (req, res) => {
  try {
    const { pin } = req.query;
    
    if (!pin) {
      return res.status(400).json({ error: 'PIN parameter is required' });
    }
    
    const url = `https://datacatalog.cookcountyil.gov/resource/csik-bsws.json?pin=${pin}&$order=year DESC&$limit=1`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Cook County API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
    
  } catch (error) {
    console.error('Error fetching commercial valuation:', error);
    res.status(500).json({ error: 'Failed to fetch commercial valuation', details: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
