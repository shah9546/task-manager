// Bring in Express, the library that makes building a server easy
const express = require('express');

// Create the app (this is our server)
const app = express();

// Let the server read JSON sent to it
app.use(express.json());

// When someone visits /api/health, reply with a small message
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Task Manager API is running' });
});

// Start listening on port 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});