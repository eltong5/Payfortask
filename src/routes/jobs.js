const express = require('express');
const { createJob, getMyJobs, getJobById, updateJobStatus, markJobCompleted } = require('../controllers/jobsController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

router.post('/', createJob);
router.get('/my', getMyJobs);
router.get('/:id', getJobById);
router.put('/:id/status', updateJobStatus);
router.put('/:id/complete', markJobCompleted);

module.exports = router;