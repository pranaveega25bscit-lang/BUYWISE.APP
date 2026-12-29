const express = require('express');
const router = express.Router();
const { getProgress, markComplete, toggleBookmark } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getProgress);
router.post('/complete', protect, markComplete);
router.post('/bookmark', protect, toggleBookmark);

module.exports = router;
