const Topic = require('../models/Topic');

const getTopics = async (req, res) => {
  const { q, category } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (q) {
    filter.$or = [
      { 'title.en': { $regex: q, $options: 'i' } },
      { 'title.ta': { $regex: q, $options: 'i' } },
      { 'summary.en': { $regex: q, $options: 'i' } },
      { 'summary.ta': { $regex: q, $options: 'i' } },
      { category: { $regex: q, $options: 'i' } }
    ];
  }
  const topics = await Topic.find(filter).sort({ order: 1 });
  res.json(topics);
};

const getTopic = async (req, res) => {
  const topic = await Topic.findOne({ id: req.params.id });
  if (!topic) return res.status(404).json({ message: 'Topic not found' });
  res.json(topic);
};

module.exports = { getTopics, getTopic };
