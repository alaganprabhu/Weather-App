require('dotenv').config();
const express = require('express');
const cors = require('cors');
const weatherRoutes = require('./routes/weatherRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend application
app.use(cors());

// Middleware to parse incoming JSON payloads
app.use(express.json());

// API Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Weather Backend API is running smoothly' });
});

// API Routes
app.use('/api', weatherRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Requested API endpoint not found' });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`🌤️  Weather API Server running on port ${PORT}`);
  console.log(`http://localhost:${PORT}/api/weather?city=Coimbatore`);
  console.log(`=================================`);
});
