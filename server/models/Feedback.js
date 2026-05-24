const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  answerId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Answer',
  },
  fluencyScore: { type: Number, required: true },
  grammarScore: { type: Number, required: true },
  confidenceScore: { type: Number, required: true },
  clarityScore: { type: Number, required: true },
  relevanceScore: { type: Number, required: true },
  suggestions: {
    type: [String],
    required: true,
  },
  feedbackText: {
    type: String,
    required: true,
  },
  overallSummary: {
    type: String,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Feedback', feedbackSchema);
