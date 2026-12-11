const mongoose = require('mongoose');

// The "shape" of one user
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true }, // will be stored scrambled
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);