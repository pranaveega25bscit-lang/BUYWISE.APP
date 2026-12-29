const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { protect, adminOnly } = require('../middleware/auth');
const { listTopics, createTopic, updateTopic, deleteTopic } = require('../controllers/adminContentController');
const Quiz = require('../models/Quiz');

router.use(protect, adminOnly);
router.get('/topics', listTopics);
router.post('/topics', createTopic);
router.put('/topics/:id', updateTopic);
router.delete('/topics/:id', deleteTopic);

router.post('/quizzes', [
  body('topicId').trim().notEmpty(),
  body('title.en').trim().notEmpty(),
  body('questions').isArray({ min: 1 }),
  async (req, res) => {
    const exists = await Quiz.findOne({ topicId: req.body.topicId });
    if (exists) return res.status(400).json({ message: 'Quiz for this topic already exists' });
    const quiz = await Quiz.create(req.body);
    res.status(201).json(quiz);
  }
]);

module.exports = router;
