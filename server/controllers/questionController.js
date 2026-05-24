const asyncHandler = require('express-async-handler');
const Question = require('../models/Question');

// @desc    Get questions
// @route   GET /api/questions
// @access  Private
const getQuestions = async (req, res, next) => {
  try {
    const { category, level } = req.query;
    let query = {};
    if (category) query.category = category;
    if (level) query.level = level;

    const questions = await Question.find(query);
    res.status(200).json(questions);
  } catch (error) {
    next(error);
  }
};

// @desc    Add a question
// @route   POST /api/questions
// @access  Private (Should be Admin, but keeping it simple for now)
const addQuestion = async (req, res, next) => {
  try {
    const { questionText, level, category } = req.body;

    if (!questionText || !level || !category) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    const question = await Question.create({
      questionText,
      level,
      category
    });

    res.status(201).json(question);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getQuestions,
  addQuestion
};
