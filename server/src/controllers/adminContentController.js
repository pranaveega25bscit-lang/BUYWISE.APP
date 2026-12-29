const { body, validationResult } = require('express-validator');
const Topic = require('../models/Topic');
const Quiz = require('../models/Quiz');

const listTopics = async (req, res) => res.json(await Topic.find().sort({ order: 1 }));

const createTopic = [
  body('id').trim().notEmpty(),
  body('category').trim().notEmpty(),
  body('title.en').trim().notEmpty(),
  body('content.en').trim().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const exists = await Topic.findOne({ id: req.body.id });
    if (exists) return res.status(400).json({ message: 'Topic ID already exists' });
    const topic = await Topic.create(req.body);
    res.status(201).json(topic);
  }
];

const updateTopic = async (req, res) => {
  const topic = await Topic.findOne({ id: req.params.id });
  if (!topic) return res.status(404).json({ message: 'Topic not found' });
  const allowed = ['category', 'title', 'summary', 'content', 'icon', 'order'];
  for (const key of allowed) if (req.body[key] !== undefined) topic[key] = req.body[key];
  await topic.save();
  res.json(topic);
};

const deleteTopic = async (req, res) => {
  const topic = await Topic.findOne({ id: req.params.id });
  if (!topic) return res.status(404).json({ message: 'Topic not found' });
  await Topic.deleteOne({ id: req.params.id });
  await Quiz.deleteOne({ topicId: req.params.id });
  res.json({ message: 'Topic and associated quiz deleted' });
};

module.exports = { listTopics, createTopic, updateTopic, deleteTopic };
