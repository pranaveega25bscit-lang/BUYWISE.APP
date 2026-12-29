const express = require('express');
const router = express.Router();
const { getQuizzes, getQuizByTopic, submitQuiz } = require('../controllers/quizController');
const { optionalAuth } = require('../middleware/auth');

router.get('/', getQuizzes);
router.get('/:topicId', getQuizByTopic);
router.post('/:topicId/submit', optionalAuth, submitQuiz);

module.exports = router;
