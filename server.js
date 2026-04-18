require('dotenv').config();
const express = require('express');
const cors = require('cors');
const createTables = require('./src/config/initDb');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database
createTables();

// Start scheduler
require('./src/utils/scheduler');

// Routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/users', require('./src/routes/users'));
app.use('/api/technicians', require('./src/routes/technicians'));
app.use('/api/services', require('./src/routes/services'));
app.use('/api/jobs', require('./src/routes/jobs'));
app.use('/api/payments', require('./src/routes/payments'));

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to PayForTask API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;