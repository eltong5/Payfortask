const pool = require('../config/database');

class Technician {
  static async create({ userId, skills, experience, location, description, verified = false }) {
    const query = `
      INSERT INTO technicians (user_id, skills, experience, location, description, verified, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW())
      RETURNING *
    `;
    const values = [userId, skills, experience, location, description, verified];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const query = 'SELECT * FROM technicians WHERE user_id = $1';
    const result = await pool.query(query, [userId]);
    return result.rows[0];
  }

  static async findAll() {
    const query = 'SELECT * FROM technicians WHERE verified = true';
    const result = await pool.query(query);
    return result.rows;
  }

  static async update(userId, updates) {
    const fields = Object.keys(updates);
    const values = Object.values(updates);
    const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
    const query = `UPDATE technicians SET ${setClause} WHERE user_id = $${fields.length + 1} RETURNING *`;
    values.push(userId);
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async searchBySkills(skills) {
    const query = 'SELECT * FROM technicians WHERE verified = true AND $1 = ANY(skills)';
    const result = await pool.query(query, [skills]);
    return result.rows;
  }
}

module.exports = Technician;