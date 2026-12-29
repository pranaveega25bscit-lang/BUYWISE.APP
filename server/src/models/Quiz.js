const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  q: { en: String, ta: String },
  options: [{ en: String, ta: String }],
  answerIndex: { type: Number, required: true }
}, { _id: false });

const quizSchema = new mongoose.Schema({
  topicId: { type: String, required: true, unique: true },
  title: { en: String, ta: String },
  questions: [questionSchema]
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);
