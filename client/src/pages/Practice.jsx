import { useState, useEffect } from 'react';
import api from '../services/api';
import VoiceRecorder from '../components/VoiceRecorder';
import FeedbackCard from '../components/FeedbackCard';
import { Sparkles, RefreshCw } from 'lucide-react';

const Practice = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [feedbackData, setFeedbackData] = useState(null);
  
  // Filters
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');

  useEffect(() => {
    fetchQuestions();
  }, [category, level]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      let query = '';
      if (category) query += `category=${category}&`;
      if (level) query += `level=${level}`;
      
      const { data } = await api.get(`/questions?${query}`);
      setQuestions(data);
      if (data.length > 0) {
        // Pick a random question
        const randomIdx = Math.floor(Math.random() * data.length);
        setCurrentQuestion(data[randomIdx]);
      } else {
        setCurrentQuestion(null);
      }
    } catch (error) {
      console.error("Error fetching questions", error);
    } finally {
      setLoading(false);
    }
  };

  const handleNextQuestion = () => {
    if (questions.length > 0) {
      const randomIdx = Math.floor(Math.random() * questions.length);
      setCurrentQuestion(questions[randomIdx]);
      setFeedbackData(null); // Reset feedback for next question
    }
  };

  const handleRecordingComplete = async (audioBlob) => {
    if (!currentQuestion) return;
    
    setProcessing(true);
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob);
      formData.append('questionId', currentQuestion._id);
      
      // Fallback if browser SpeechRecognition is available (optional enhancement)
      
      const { data } = await api.post('/ai/evaluate', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setFeedbackData(data);
    } catch (error) {
      console.error("Error evaluating answer", error);
      alert(error.response?.data?.message || 'Failed to process answer. Please check API keys.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400">Practice Session</h1>
          <p className="text-gray-400 mt-1">Select a category and start speaking.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select 
            className="input-field py-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Behavioral">Behavioral</option>
            <option value="Technical">Technical</option>
            <option value="Leadership">Leadership</option>
          </select>
          <select 
            className="input-field py-2"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">All Levels</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {!loading && !currentQuestion && (
        <div className="glass-card p-12 text-center text-gray-400">
          No questions found for the selected filters.
        </div>
      )}

      {loading && (
        <div className="text-center py-12 text-gray-400">Loading questions...</div>
      )}

      {!loading && currentQuestion && (
        <div className="grid lg:grid-cols-12 gap-8">
          <div className={`lg:col-span-${feedbackData ? '4' : '8 lg:col-start-3'} space-y-6 transition-all duration-500`}>
            <div className="glass-card p-8 border-t-4 border-t-primary-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={100} />
              </div>
              <div className="flex justify-between items-start mb-6">
                <span className="bg-primary-500/20 text-primary-400 text-xs font-bold px-3 py-1 rounded-full border border-primary-500/30">
                  {currentQuestion.category} • {currentQuestion.level}
                </span>
                <button onClick={handleNextQuestion} className="text-gray-400 hover:text-white transition-colors" title="Skip Question">
                  <RefreshCw size={20} />
                </button>
              </div>
              <h2 className="text-2xl font-medium leading-relaxed relative z-10">
                {currentQuestion.questionText}
              </h2>
            </div>

            {!feedbackData && (
              <VoiceRecorder 
                onRecordingComplete={handleRecordingComplete} 
                isProcessing={processing}
              />
            )}
            
            {feedbackData && (
              <button onClick={handleNextQuestion} className="btn-primary w-full py-3 flex justify-center items-center gap-2">
                Practice Next Question <RefreshCw size={18} />
              </button>
            )}
          </div>

          {feedbackData && (
            <div className="lg:col-span-8 animate-in fade-in slide-in-from-right-8 duration-500">
              <FeedbackCard 
                feedback={feedbackData.feedback} 
                transcript={feedbackData.answer.transcript} 
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Practice;
