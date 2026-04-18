const pool = require('../config/database');

class Review {
  static async create({ jobId, reviewerId, revieweeId, rating, comment }) {
    const query = `
      INSERT INTO reviews (job_id, reviewer_id, reviewee_id, rating, comment, created_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
      RETURNING *
    `;
    const values = [jobId, reviewerId, revieweeId, rating, comment];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByReviewee(revieweeId) {
    const query = 'SELECT * FROM reviews WHERE reviewee_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [revieweeId]);
    return result.rows;
  }

  static async getAverageRating(revieweeId) {
    const query = 'SELECT AVG(rating) as average_rating FROM reviews WHERE reviewee_id = $1';
    const result = await pool.query(query, [revieweeId]);
    return result.rows[0].average_rating;
  }
}

module.exports = Review;