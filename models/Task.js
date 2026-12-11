const mongoose = require('mongoose');

// The "shape" of one task
const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // who owns it
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);