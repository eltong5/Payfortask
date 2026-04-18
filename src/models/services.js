const pool = require('../config/database');

class Service {
  static async create({ name, description, basePrice }) {
    const query = `
      INSERT INTO services (name, description, base_price, created_at)
      VALUES ($1, $2, $3, NOW())
      RETURNING *
    `;
    const values = [name, description, basePrice];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findAll() {
    const query = 'SELECT * FROM services';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findById(id) {
    const query = 'SELECT * FROM services WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Service;