const express = require('express');
const { getAllServices, createService, getServiceById } = require('../controllers/servicesController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllServices);
router.get('/:id', getServiceById);
router.post('/', authenticateToken, createService); // Maybe admin only, but for MVP

module.exports = router;