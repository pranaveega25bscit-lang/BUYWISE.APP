const { createModel } = require('../config/orm');
const bcrypt = require('bcryptjs');

module.exports = createModel('User', {
  schema: {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    language: { type: String, enum: ['en', 'ta'], default: 'en' },
    bookmarks: [{ type: String }],
    quizHistory: [{
      topicId: { type: String },
      score: { type: Number },
      total: { type: Number },
      percent: { type: Number },
      takenAt: { type: Date, default: Date.now }
    }],
    progress: [{
      topicId: { type: String, required: true },
      completed: { type: Boolean, default: false },
      score: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      updatedAt: { type: Date, default: Date.now }
    }]
  },
  options: { timestamps: true },
  preSave: async function () {
    if (this.password && !this.password.startsWith('$2')) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  },
  methods: {
    async matchPassword(entered) {
      return bcrypt.compare(entered, this.password);
    }
  }
});
