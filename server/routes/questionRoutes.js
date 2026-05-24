const express = require('express');
const router = express.Router();
const { getQuestions, addQuestion } = require('../controllers/questionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getQuestions).post(protect, addQuestion);

module.exports = router;
