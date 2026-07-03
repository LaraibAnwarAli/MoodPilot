const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'moodpilot_super_secret_jwt_token_key_13579';

const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Please provide all required fields: name, email, password' });
  }

  try {
    // Check if user already exists
    const userExistQuery = 'SELECT id FROM users WHERE email = $1';
    const userExistCheck = await pool.query(userExistQuery, [email.toLowerCase().trim()]);

    if (userExistCheck.rows.length > 0) {
      return res.status(400).json({ error: 'An account with this email address already exists.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert user
    const insertUserQuery = `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, name, email, created_at
    `;
    const result = await pool.query(insertUserQuery, [
      name.trim(),
      email.toLowerCase().trim(),
      hashedPassword
    ]);

    const newUser = result.rows[0];

    // Generate JWT token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      message: 'Account created successfully!',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (err) {
    console.error(`[Auth Controller] Register Error: ${err.message}`);
    return res.status(500).json({ error: 'Database error encountered during registration. Please try again.' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Please enter both email and password.' });
  }

  try {
    // Find user
    const findUserQuery = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(findUserQuery, [email.toLowerCase().trim()]);

    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid login credentials. User not found.' });
    }

    const user = result.rows[0];

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid login credentials. Incorrect password.' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      message: 'Logged in successfully!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error(`[Auth Controller] Login Error: ${err.message}`);
    return res.status(500).json({ error: 'Server error encountered during authentication.' });
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const profileQuery = 'SELECT id, name, email, created_at FROM users WHERE id = $1';
    const result = await pool.query(profileQuery, [userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User profile not found.' });
    }

    return res.status(200).json({ user: result.rows[0] });
  } catch (err) {
    console.error(`[Auth Controller] Profile Error: ${err.message}`);
    return res.status(500).json({ error: 'Failed to retrieve profile data.' });
  }
};

module.exports = {
  register,
  login,
  getProfile
};
