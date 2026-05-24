const asyncHandler = require('express-async-handler');
const Report = require('../models/Report');
const Feedback = require('../models/Feedback');
const Answer = require('../models/Answer');

// @desc    Get user report/dashboard data
// @route   GET /api/reports/me
// @access  Private
const getMyReport = async (req, res, next) => {
  try {
    // Basic implementation: aggregate from Feedbacks
    const answers = await Answer.find({ userId: req.user._id });
    const answerIds = answers.map(a => a._id);

    const feedbacks = await Feedback.find({ answerId: { $in: answerIds } });

    if (feedbacks.length === 0) {
      return res.status(200).json({
        totalPracticed: 0,
        averageScores: { fluency: 0, grammar: 0, confidence: 0, clarity: 0, relevance: 0, overall: 0 },
        strengths: [],
        weaknesses: []
      });
    }

    let totals = { fluency: 0, grammar: 0, confidence: 0, clarity: 0, relevance: 0 };
    
    feedbacks.forEach(fb => {
      totals.fluency += fb.fluencyScore;
      totals.grammar += fb.grammarScore;
      totals.confidence += fb.confidenceScore;
      totals.clarity += fb.clarityScore;
      totals.relevance += fb.relevanceScore;
    });

    const count = feedbacks.length;
    const avg = {
      fluency: totals.fluency / count,
      grammar: totals.grammar / count,
      confidence: totals.confidence / count,
      clarity: totals.clarity / count,
      relevance: totals.relevance / count,
    };
    avg.overall = (avg.fluency + avg.grammar + avg.confidence + avg.clarity + avg.relevance) / 5;

    // Save or update report in DB
    let report = await Report.findOne({ userId: req.user._id });
    if (!report) {
      report = await Report.create({
        userId: req.user._id,
        totalPracticed: count,
        averageScores: avg,
        strengths: [], // simplified
        weaknesses: [] // simplified
      });
    } else {
      report.totalPracticed = count;
      report.averageScores = avg;
      await report.save();
    }

    res.status(200).json(report);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyReport
};
