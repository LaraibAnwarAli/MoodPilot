const express = require('express');
const { generateBrief, getBriefs } = require('../controllers/briefController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/generate', authMiddleware, generateBrief);
router.get('/', authMiddleware, getBriefs);

module.exports = router;
