const rateLimit = require('../middleware/rateLimit');
const { body } = require('express-validator');
const Feedback = require('../models/Feedback');
const { protect } = require('../middleware/auth');

module.exports = [
  protect,
  rateLimit(10, 10 * 60 * 1000),
  body('message').trim().isLength({ min: 3, max: 2000 }).withMessage('Message must be 3-2000 characters'),
  async (req, res) => {
    const { validationResult } = require('express-validator');
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const fb = await Feedback.create({ user: req.user._id, name: req.user.name, message: req.body.message.trim() });
    res.status(201).json(fb);
  }
];
