const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  code: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  credits: {
    type: Number,
    required: true,
    default: 4,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Subject', subjectSchema);

