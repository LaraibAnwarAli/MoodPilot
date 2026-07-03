const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectWithRetry, pool } = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const moodboardRoutes = require('./routes/moodboardRoutes');
const briefRoutes = require('./routes/briefRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend accessibility
app.use(cors({
  origin: '*', // Allow all origins for easier docker setup. Adjust in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Table Initialization Script
const initializeDatabase = async () => {
  const createTablesQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS moodboards (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      brand_name VARCHAR(100) NOT NULL,
      business_type VARCHAR(100),
      target_audience VARCHAR(255),
      brand_vibe VARCHAR(100),
      preferred_colors VARCHAR(100),
      generated_palette JSONB NOT NULL,
      font_pairing JSONB NOT NULL,
      design_direction TEXT NOT NULL,
      website_sections JSONB NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS briefs (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      moodboard_id INT REFERENCES moodboards(id) ON DELETE CASCADE,
      project_overview TEXT NOT NULL,
      website_pages JSONB NOT NULL,
      features JSONB NOT NULL,
      timeline JSONB NOT NULL,
      proposal_text TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    console.log('[DB] Ensuring database tables are initialized...');
    await pool.query(createTablesQuery);
    console.log('[DB] All database tables checked/created successfully.');
  } catch (err) {
    console.error(`[DB] Initialization Error: ${err.message}`);
    process.exit(1);
  }
};

// Healthcheck Route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// Mount routing endpoints
app.use('/api/auth', authRoutes);
app.use('/api/moodboards', moodboardRoutes);
app.use('/api/briefs', briefRoutes);

// Server startup flow
const startServer = async () => {
  // 1. Connect to PostgreSQL (with retries)
  await connectWithRetry();

  // 2. Initialize database structure
  await initializeDatabase();

  // 3. Bind port & listen
  app.listen(PORT, () => {
    console.log(`[Server] MoodPilot AI REST API running on port ${PORT}`);
  });
};

startServer();
