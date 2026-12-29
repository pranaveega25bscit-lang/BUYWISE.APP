const User = require('../models/User');
const Topic = require('../models/Topic');
const Quiz = require('../models/Quiz');
const Feedback = require('../models/Feedback');

const stats = async (req, res) => {
  const [users, topics, quizzes, feedbacks] = await Promise.all([
    User.countDocuments(),
    Topic.countDocuments(),
    Quiz.countDocuments(),
    Feedback.countDocuments()
  ]);
  const recentUsers = await User.find().select('-password').sort({ createdAt: -1 }).limit(5);
  res.json({ users, topics, quizzes, feedbacks, recentUsers });
};

const users = async (req, res) => {
  const list = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(list);
};

const updateRole = async (req, res) => {
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (user.password) delete user.password;
  res.json(user);
};

const deleteUser = async (req, res) => {
  if (req.params.id === String(req.user._id)) return res.status(400).json({ message: 'Cannot delete yourself' });
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted' });
};

const getFeedbacks = async (req, res) => {
  const list = await Feedback.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(list);
};

module.exports = { stats, users, updateRole, deleteUser, getFeedbacks };
