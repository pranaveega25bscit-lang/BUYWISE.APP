const Topic = require('../models/Topic');

const categoryBreakdown = async (req, res) => {
  const topics = await Topic.find();
  const counts = {};
  for (const tp of topics) counts[tp.category] = (counts[tp.category] || 0) + 1;
  res.json(Object.entries(counts).map(([category, count]) => ({ category, count })));
};

module.exports = { categoryBreakdown };
