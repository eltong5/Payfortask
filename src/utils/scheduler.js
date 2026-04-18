const cron = require('node-cron');
const pool = require('../config/database');

// Run every hour
cron.schedule('0 * * * *', async () => {
  console.log('Running auto-approval check...');

  try {
    // Find jobs completed more than 48 hours ago with payment held
    const query = `
      SELECT j.id, j.completed_at
      FROM jobs j
      JOIN payments p ON j.id = p.job_id
      WHERE j.status = 'completed'
        AND p.status = 'held'
        AND j.completed_at < NOW() - INTERVAL '48 hours'
    `;
    const result = await pool.query(query);

    for (const row of result.rows) {
      // Auto-approve and release payment
      await pool.query('UPDATE payments SET status = \'released\', released_at = NOW() WHERE job_id = $1', [row.id]);
      console.log(`Auto-approved payment for job ${row.id}`);
    }
  } catch (error) {
    console.error('Error in auto-approval:', error);
  }
});

console.log('Auto-approval scheduler started');