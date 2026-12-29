const express = require('express');
const router = express.Router();
const { stats, users, updateRole, deleteUser, getFeedbacks } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);
router.get('/stats', stats);
router.get('/users', users);
router.put('/users/:id/role', updateRole);
router.delete('/users/:id', deleteUser);
router.get('/feedbacks', getFeedbacks);

module.exports = router;
