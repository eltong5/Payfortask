const express = require('express');
const { createProfile, getProfile, updateProfile, listTechnicians, searchTechnicians } = require('../controllers/techniciansController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Protected routes for technician profile management
router.post('/profile', authenticateToken, createProfile);
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, updateProfile);

// Public routes for listing and searching technicians
router.get('/', listTechnicians);
router.get('/search', searchTechnicians);

module.exports = router;