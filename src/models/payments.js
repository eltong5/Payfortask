const pool = require('../config/database');

class Payment {
  static async create({ jobId, amount, commission, status = 'held' }) {
    const query = `
      INSERT INTO payments (job_id, amount, commission, status, created_at)
      VALUES ($1, $2, $3, $4, NOW())
      RETURNING *
    `;
    const values = [jobId, amount, commission, status];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByJobId(jobId) {
    const query = 'SELECT * FROM payments WHERE job_id = $1';
    const result = await pool.query(query, [jobId]);
    return result.rows[0];
  }

  static async release(jobId) {
    const query = 'UPDATE payments SET status = \'released\', released_at = NOW() WHERE job_id = $1 RETURNING *';
    const result = await pool.query(query, [jobId]);
    return result.rows[0];
  }

  static async dispute(jobId) {
    const query = 'UPDATE payments SET status = \'disputed\' WHERE job_id = $1 RETURNING *';
    const result = await pool.query(query, [jobId]);
    return result.rows[0];
  }
}

module.exports = Payment;