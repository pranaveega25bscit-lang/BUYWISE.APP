const { createModel } = require('../config/orm');

module.exports = createModel('Topic', {
  schema: {
    id: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    title: { en: String, ta: String },
    summary: { en: String, ta: String },
    content: { en: String, ta: String },
    icon: { type: String, default: '📘' },
    order: { type: Number, default: 0 }
  },
  options: { timestamps: true }
});
