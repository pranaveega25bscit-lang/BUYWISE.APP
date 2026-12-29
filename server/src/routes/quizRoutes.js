const express = require('express');
const router = express.Router();
const { getQuizzes, getQuizByTopic, submitQuiz } = require('../controllers/quizController');
const { protect } = require('../middleware/auth');

router.get('/', getQuizzes);
router.get('/:topicId', getQuizByTopic);
router.post('/:topicId/submit', protect, submitQuiz);

module.exports = router;
