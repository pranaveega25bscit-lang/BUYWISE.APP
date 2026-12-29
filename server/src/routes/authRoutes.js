const express = require('express');
const router = express.Router();
const { register, login, me, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');

router.post('/register', rateLimit(10), register);
router.post('/login', rateLimit(20), login);
router.get('/me', protect, me);
router.put('/profile', protect, updateProfile);

module.exports = router;
