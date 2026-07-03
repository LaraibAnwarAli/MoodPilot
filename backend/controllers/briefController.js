const { pool } = require('../config/db');
const { generateBriefProposal } = require('../utils/generator');

const generateBrief = async (req, res) => {
  const { moodboard_id } = req.body;
  const userId = req.user.id;

  if (!moodboard_id) {
    return res.status(400).json({ error: 'Please select an existing moodboard to generate a proposal brief.' });
  }

  try {
    // Check if moodboard belongs to user
    const selectMoodboardQuery = 'SELECT * FROM moodboards WHERE id = $1 AND user_id = $2';
    const mbCheck = await pool.query(selectMoodboardQuery, [moodboard_id, userId]);

    if (mbCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Moodboard not found or access denied.' });
    }

    const moodboard = mbCheck.rows[0];

    // Check if brief already exists for this moodboard
    const checkExistQuery = 'SELECT * FROM briefs WHERE moodboard_id = $1 AND user_id = $2';
    const existCheck = await pool.query(checkExistQuery, [moodboard_id, userId]);

    if (existCheck.rows.length > 0) {
      return res.status(200).json({
        message: 'Loaded existing proposal brief.',
        brief: existCheck.rows[0],
        brand_name: moodboard.brand_name
      });
    }

    // Generate brand proposal details
    const proposal = generateBriefProposal(moodboard);

    // Save proposal to db
    const insertQuery = `
      INSERT INTO briefs (
        user_id, moodboard_id, project_overview, website_pages, features, timeline, proposal_text
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const result = await pool.query(insertQuery, [
      userId,
      moodboard_id,
      proposal.project_overview,
      JSON.stringify(proposal.website_pages),
      JSON.stringify(proposal.features),
      JSON.stringify(proposal.timeline),
      proposal.proposal_text
    ]);

    return res.status(201).json({
      message: 'Professional project proposal brief generated successfully!',
      brief: result.rows[0],
      brand_name: moodboard.brand_name
    });
  } catch (err) {
    console.error(`[Brief Controller] Generate Error: ${err.message}`);
    return res.status(500).json({ error: 'Failed to generate brief proposal.' });
  }
};

const getBriefs = async (req, res) => {
  const userId = req.user.id;

  try {
    const selectQuery = `
      SELECT b.*, m.brand_name, m.brand_vibe, m.business_type 
      FROM briefs b 
      JOIN moodboards m ON b.moodboard_id = m.id 
      WHERE b.user_id = $1 
      ORDER BY b.created_at DESC
    `;
    const result = await pool.query(selectQuery, [userId]);
    return res.status(200).json({ briefs: result.rows[0] ? result.rows : [] });
  } catch (err) {
    console.error(`[Brief Controller] Get All Error: ${err.message}`);
    return res.status(500).json({ error: 'Failed to retrieve brief proposals.' });
  }
};

module.exports = {
  generateBrief,
  getBriefs
};
