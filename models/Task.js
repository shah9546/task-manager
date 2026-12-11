const mongoose = require('mongoose');

// The "shape" of one task
const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true }, // must have a title
    completed: { type: Boolean, default: false },        // starts as not done
  },
  { timestamps: true } // adds createdAt and updatedAt by itself
);

// Make a model called "Task" and share it with other files
module.exports = mongoose.model('Task', taskSchema);
