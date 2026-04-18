const pool = require('../config/database');

class Job {
  static async create({ clientId, technicianId, serviceId, description, location, scheduledAt, estimatedPrice }) {
    const query = `
      INSERT INTO jobs (client_id, technician_id, service_id, description, location, scheduled_at, estimated_price, status, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', NOW())
      RETURNING *
    `;
    const values = [clientId, technicianId, serviceId, description, location, scheduledAt, estimatedPrice];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM jobs WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findByClient(clientId) {
    const query = 'SELECT * FROM jobs WHERE client_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [clientId]);
    return result.rows;
  }

  static async findByTechnician(technicianId) {
    const query = 'SELECT * FROM jobs WHERE technician_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [technicianId]);
    return result.rows;
  }

  static async updateStatus(id, status) {
    const query = 'UPDATE jobs SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *';
    const result = await pool.query(query, [status, id]);
    return result.rows[0];
  }

  static async markCompleted(id) {
    const query = 'UPDATE jobs SET status = \'completed\', completed_at = NOW(), updated_at = NOW() WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Job;