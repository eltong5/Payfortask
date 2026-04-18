const express = require('express');
const { payForJob, getPaymentByJob, approvePayment, disputePayment } = require('../controllers/paymentsController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

router.post('/pay', payForJob);
router.get('/job/:jobId', getPaymentByJob);
router.put('/approve/:jobId', approvePayment);
router.put('/dispute/:jobId', disputePayment);

module.exports = router;