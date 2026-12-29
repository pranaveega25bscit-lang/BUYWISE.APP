const Quiz = require('../models/Quiz');
const User = require('../models/User');

const getQuizzes = async (req, res) => {
  const quizzes = await Quiz.find().sort({ topicId: 1 });
  res.json(quizzes);
};

const getQuizByTopic = async (req, res) => {
  const quiz = await Quiz.findOne({ topicId: req.params.topicId });
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  res.json(quiz);
};

const submitQuiz = async (req, res) => {
  const quiz = await Quiz.findOne({ topicId: req.params.topicId });
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  const answers = req.body.answers || [];
  let score = 0;
  quiz.questions.forEach((q, i) => { if (answers[i] === q.answerIndex) score++; });
  const total = quiz.questions.length;

  if (req.user) {
    if (!req.user.quizHistory) req.user.quizHistory = [];
    req.user.quizHistory.push({ topicId: req.params.topicId, score, total, percent: Math.round((score / total) * 100), takenAt: new Date() });
    const existing = req.user.progress.find(p => p.topicId === req.params.topicId);
    if (existing) {
      existing.score = Math.max(existing.score, score);
      existing.total = total;
      existing.completed = true;
      existing.updatedAt = new Date();
    } else {
      req.user.progress.push({ topicId: req.params.topicId, score, total, completed: true, updatedAt: new Date() });
    }
    await req.user.save();
  }

  res.json({ score, total, percent: Math.round((score / total) * 100) });
};

module.exports = { getQuizzes, getQuizByTopic, submitQuiz };
