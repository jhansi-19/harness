const mongoose = require('mongoose');

const buildSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      unique: true,
      required: true,
      index: true,
    },
    repository: {
      type: String,
      required: true,
      index: true,
    },
    coverage_percent: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    bug_count: {
      type: Number,
      required: true,
      min: 0,
    },
    code_smell_count: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['PASS', 'WARN', 'FAIL'],
      required: true,
    },
    reasons: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Build = mongoose.model('Build', buildSchema);

module.exports = Build;
