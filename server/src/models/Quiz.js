const { createModel } = require('../config/orm');

module.exports = createModel('Quiz', {
  schema: {
    topicId: { type: String, required: true, unique: true },
    title: { en: String, ta: String },
    questions: [{
      q: { en: String, ta: String },
      options: [{ en: String, ta: String }],
      answerIndex: { type: Number, required: true }
    }]
  },
  options: { timestamps: true }
});
