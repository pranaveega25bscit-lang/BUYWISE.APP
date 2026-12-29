const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  title: { en: String, ta: String },
  summary: { en: String, ta: String },
  content: { en: String, ta: String },
  icon: { type: String, default: '📘' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Topic', topicSchema);
