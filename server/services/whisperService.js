const OpenAI = require('openai');
const fs = require('fs');

const transcribeAudio = async (audioFilePath) => {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(audioFilePath),
      model: 'whisper-1',
    });

    return transcription.text;
  } catch (error) {
    console.error('Error calling Whisper API:', error);
    throw new Error('Failed to transcribe audio');
  }
};

module.exports = {
  transcribeAudio
};
