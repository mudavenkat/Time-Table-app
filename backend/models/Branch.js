const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  department: {
    type: String,
    required: true,
    trim: true,
  },
  semester: {
    type: Number,
    required: true,
    default: 5,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Branch', branchSchema);

