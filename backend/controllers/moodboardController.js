const { pool } = require('../config/db');
const { generateBrandKit } = require('../utils/generator');

const createMoodboard = async (req, res) => {
  const { brand_name, business_type, target_audience, brand_vibe, preferred_colors, website_goal } = req.body;
  const userId = req.user.id;

  if (!brand_name) {
    return res.status(400).json({ error: 'A brand name is required to start a project.' });
  }

  try {
    // Generate moodboard kit details
    const brandKit = generateBrandKit(
      brand_name,
      business_type || 'General',
      target_audience || 'General Public',
      brand_vibe || 'Minimalist',
      preferred_colors || 'Vibrant',
      website_goal || 'Create a premium brand website'
    );

    // Insert into db
    const insertQuery = `
      INSERT INTO moodboards (
        user_id, brand_name, business_type, target_audience, brand_vibe, 
        preferred_colors, generated_palette, font_pairing, design_direction, website_sections
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `;

    const result = await pool.query(insertQuery, [
      userId,
      brand_name,
      business_type || 'General',
      target_audience || 'General Public',
      brand_vibe || 'Minimalist',
      preferred_colors || 'Vibrant',
      JSON.stringify(brandKit.generated_palette),
      JSON.stringify(brandKit.font_pairing),
      brandKit.design_direction,
      JSON.stringify(brandKit.website_sections)
    ]);

    return res.status(201).json({
      message: 'Moodboard generated and saved successfully!',
      moodboard: result.rows[0]
    });
  } catch (err) {
    console.error(`[Moodboard Controller] Create Error: ${err.message}`);
    return res.status(500).json({ error: 'Failed to generate visual moodboard.' });
  }
};

const getMoodboards = async (req, res) => {
  const userId = req.user.id;

  try {
    const selectQuery = 'SELECT * FROM moodboards WHERE user_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(selectQuery, [userId]);
    return res.status(200).json({ moodboards: result.rows[0] ? result.rows : [] });
  } catch (err) {
    console.error(`[Moodboard Controller] Get All Error: ${err.message}`);
    return res.status(500).json({ error: 'Failed to fetch user moodboards.' });
  }
};

const getMoodboardById = async (req, res) => {
  const userId = req.user.id;
  const moodboardId = req.params.id;

  try {
    const selectQuery = 'SELECT * FROM moodboards WHERE id = $1 AND user_id = $2';
    const result = await pool.query(selectQuery, [moodboardId, userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Moodboard not found or unauthorized access.' });
    }

    return res.status(200).json({ moodboard: result.rows[0] });
  } catch (err) {
    console.error(`[Moodboard Controller] Get Single Error: ${err.message}`);
    return res.status(500).json({ error: 'Failed to retrieve moodboard details.' });
  }
};

const deleteMoodboard = async (req, res) => {
  const userId = req.user.id;
  const moodboardId = req.params.id;

  try {
    const deleteQuery = 'DELETE FROM moodboards WHERE id = $1 AND user_id = $2 RETURNING id';
    const result = await pool.query(deleteQuery, [moodboardId, userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Moodboard not found or unauthorized access.' });
    }

    return res.status(200).json({ message: 'Moodboard deleted successfully.', id: moodboardId });
  } catch (err) {
    console.error(`[Moodboard Controller] Delete Error: ${err.message}`);
    return res.status(500).json({ error: 'Failed to delete the selected moodboard.' });
  }
};

module.exports = {
  createMoodboard,
  getMoodboards,
  getMoodboardById,
  deleteMoodboard
};
