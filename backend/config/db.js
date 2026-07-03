const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgrespassword',
  host: process.env.DB_HOST || 'db',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'moodpilot',
});

const connectWithRetry = async (retries = 10, delay = 3000) => {
  for (let i = 0; i < retries; i++) {
    try {
      console.log(`[DB] Attempting database connection (Attempt ${i + 1}/${retries})...`);
      const client = await pool.connect();
      console.log('[DB] Connected successfully to PostgreSQL.');
      client.release();
      return pool;
    } catch (err) {
      console.error(`[DB] Connection failed: ${err.message}`);
      if (i < retries - 1) {
        console.log(`[DB] Retrying connection in ${delay / 1000}s...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        console.error('[DB] Max database connection retries reached. Exiting backend.');
        process.exit(1);
      }
    }
  }
};

module.exports = {
  pool,
  connectWithRetry,
};
