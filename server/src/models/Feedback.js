const { createModel } = require('../config/orm');

module.exports = createModel('Feedback', {
  schema: {
    user: String,
    name: String,
    message: { type: String, required: true }
  },
  options: { timestamps: true }
});
