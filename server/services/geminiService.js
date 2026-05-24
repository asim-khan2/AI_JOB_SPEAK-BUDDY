const { GoogleGenerativeAI } = require('@google/genai');

// Initialize Gemini API
const ai = new GoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY });

const evaluateAnswer = async (questionText, answerText) => {
  try {
    const prompt = `Analyze the following interview answer.

Question:
${questionText}

User Answer:
${answerText}

Evaluate the answer on:
1. Fluency
2. Grammar
3. Confidence
4. Clarity
5. Relevance

Give scores out of 10.

Provide:
- Detailed feedback
- Suggestions for improvement
- Overall summary

Return response strictly in JSON format with the following exact keys:
"fluencyScore", "grammarScore", "confidenceScore", "clarityScore", "relevanceScore", "suggestions" (array of strings), "feedbackText", "overallSummary".`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        }
    });
    
    const resultText = response.text;
    return JSON.parse(resultText);

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to evaluate answer using AI');
  }
};

module.exports = {
  evaluateAnswer
};
