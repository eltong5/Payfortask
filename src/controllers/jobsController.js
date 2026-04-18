const Job = require('../models/jobs');
const Payment = require('../models/payments');

const createJob = async (req, res) => {
  try {
    const { technicianId, serviceId, description, location, scheduledAt, estimatedPrice } = req.body;

    if (!technicianId || !serviceId || !description || !location) {
      return res.status(400).json({ error: 'Technician ID, service ID, description, and location are required' });
    }

    const job = await Job.create({
      clientId: req.user.id,
      technicianId,
      serviceId,
      description,
      location,
      scheduledAt,
      estimatedPrice,
    });

    res.status(201).json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getMyJobs = async (req, res) => {
  try {
    let jobs;
    if (req.user.role === 'client') {
      jobs = await Job.findByClient(req.user.id);
    } else if (req.user.role === 'technician') {
      jobs = await Job.findByTechnician(req.user.id);
    } else {
      return res.status(400).json({ error: 'Invalid role' });
    }
    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    // Check if user is involved
    if (job.client_id !== req.user.id && job.technician_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    res.json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateJobStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Only technician can update status, except for marking completed which client can approve later
    if (req.user.role === 'technician' && job.technician_id === req.user.id) {
      const updatedJob = await Job.updateStatus(id, status);
      res.json(updatedJob);
    } else {
      res.status(403).json({ error: 'Access denied' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const markJobCompleted = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (req.user.role === 'technician' && job.technician_id === req.user.id) {
      const updatedJob = await Job.markCompleted(id);
      res.json(updatedJob);
    } else {
      res.status(403).json({ error: 'Access denied' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createJob, getMyJobs, getJobById, updateJobStatus, markJobCompleted };