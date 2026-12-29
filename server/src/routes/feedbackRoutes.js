const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const { protect } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
  const { message } = req.body;
  if (!message || !message.trim()) return res.status(400).json({ message: 'Message required' });
  const fb = await Feedback.create({ user: req.user._id, name: req.user.name, message: message.trim() });
  res.status(201).json(fb);
});

module.exports = router;
