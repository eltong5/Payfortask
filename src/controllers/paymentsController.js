const Payment = require('../models/payments');
const Job = require('../models/jobs');

const payForJob = async (req, res) => {
  try {
    const { jobId, amount } = req.body;

    if (!jobId || !amount) {
      return res.status(400).json({ error: 'Job ID and amount are required' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (job.client_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    if (job.status !== 'pending' && job.status !== 'accepted') {
      return res.status(400).json({ error: 'Job is not in payable status' });
    }

    const commission = amount * 0.1; // 10% commission

    const payment = await Payment.create({ jobId, amount, commission });

    res.status(201).json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getPaymentByJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (job.client_id !== req.user.id && job.technician_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const payment = await Payment.findByJobId(jobId);
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const approvePayment = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (job.client_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    if (job.status !== 'completed') {
      return res.status(400).json({ error: 'Job is not completed' });
    }

    const payment = await Payment.release(jobId);
    res.json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const disputePayment = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (job.client_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const payment = await Payment.dispute(jobId);
    res.json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { payForJob, getPaymentByJob, approvePayment, disputePayment };