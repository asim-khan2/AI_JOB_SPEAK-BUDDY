const asyncHandler = require('express-async-handler');
const { transcribeAudio } = require('../services/whisperService');
const { evaluateAnswer } = require('../services/geminiService');
const Question = require('../models/Question');
const Answer = require('../models/Answer');
const Feedback = require('../models/Feedback');
const fs = require('fs');
const path = require('path');

// @desc    Process audio answer (transcribe + evaluate)
// @route   POST /api/ai/evaluate
// @access  Private
const processAnswer = async (req, res, next) => {
  try {
    const { questionId, fallbackText } = req.body;
    
    if (!questionId) {
      res.status(400);
      throw new Error('Question ID is required');
    }

    const question = await Question.findById(questionId);
    if (!question) {
      res.status(404);
      throw new Error('Question not found');
    }

    let transcript = fallbackText || '';
    let audioUrl = '';

    // If an audio file was uploaded, process it with Whisper
    if (req.file) {
      const audioPath = req.file.path;
      audioUrl = `/uploads/${req.file.filename}`;
      
      // If we have OPENAI_API_KEY, try whisper, else just use the fallbackText if available
      if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
         transcript = await transcribeAudio(audioPath);
      } else if (!transcript) {
         // Dummy transcript for testing without API keys
         transcript = "This is a fallback transcript because no OpenAI key was provided and no fallback text from Web Speech API was received.";
      }
    }

    if (!transcript) {
        res.status(400);
        throw new Error('Could not get transcript. Please provide audio or fallback text.');
    }

    // 1. Save Answer
    const answer = await Answer.create({
      userId: req.user._id,
      questionId: question._id,
      answerText: transcript,
      audioUrl: audioUrl,
      transcript: transcript
    });

    // 2. Evaluate with Gemini
    let aiEvaluation;
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
        aiEvaluation = await evaluateAnswer(question.questionText, transcript);
    } else {
        // Dummy evaluation for testing without API keys
        aiEvaluation = {
            fluencyScore: 8,
            grammarScore: 7,
            confidenceScore: 9,
            clarityScore: 8,
            relevanceScore: 9,
            suggestions: ["Try to elaborate more on your previous experience.", "Speak slightly slower."],
            feedbackText: "Good answer overall, but lacking some specific details.",
            overallSummary: "A solid response that hits the main points."
        };
    }

    // 3. Save Feedback
    const feedback = await Feedback.create({
      answerId: answer._id,
      fluencyScore: aiEvaluation.fluencyScore,
      grammarScore: aiEvaluation.grammarScore,
      confidenceScore: aiEvaluation.confidenceScore,
      clarityScore: aiEvaluation.clarityScore,
      relevanceScore: aiEvaluation.relevanceScore,
      suggestions: aiEvaluation.suggestions,
      feedbackText: aiEvaluation.feedbackText,
      overallSummary: aiEvaluation.overallSummary
    });

    res.status(201).json({
      answer,
      feedback
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  processAnswer
};
