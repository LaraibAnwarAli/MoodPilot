const express = require('express');
const { createMoodboard, getMoodboards, getMoodboardById, deleteMoodboard } = require('../controllers/moodboardController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, createMoodboard);
router.get('/', authMiddleware, getMoodboards);
router.get('/:id', authMiddleware, getMoodboardById);
router.delete('/:id', authMiddleware, deleteMoodboard);

module.exports = router;
