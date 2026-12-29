const User = require('../models/User');

const getProgress = async (req, res) => {
  res.json({ progress: req.user.progress, bookmarks: req.user.bookmarks });
};

const markComplete = async (req, res) => {
  const { topicId } = req.body;
  if (!topicId) return res.status(400).json({ message: 'topicId required' });
  const existing = req.user.progress.find(p => p.topicId === topicId);
  if (existing) { existing.completed = true; existing.updatedAt = new Date(); }
  else req.user.progress.push({ topicId, completed: true, updatedAt: new Date() });
  await req.user.save();
  res.json({ progress: req.user.progress });
};

const toggleBookmark = async (req, res) => {
  const { topicId } = req.body;
  if (!topicId) return res.status(400).json({ message: 'topicId required' });
  const idx = req.user.bookmarks.indexOf(topicId);
  if (idx >= 0) req.user.bookmarks.splice(idx, 1);
  else req.user.bookmarks.push(topicId);
  await req.user.save();
  res.json({ bookmarks: req.user.bookmarks });
};

module.exports = { getProgress, markComplete, toggleBookmark };
