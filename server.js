// server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Test route
app.get('/', function(req, res) {
  res.send('Backend is working');
});

// Example route
app.get('/data', function(req, res) {
  res.json({ message: 'Hello from backend!' });
});

// Start server
app.listen(PORT, function() {
  console.log('Server running on http://localhost:' + PORT);
});