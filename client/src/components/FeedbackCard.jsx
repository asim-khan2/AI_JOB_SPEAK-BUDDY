import { CheckCircle2, ChevronRight, MessageSquare, AlertCircle } from 'lucide-react';

const FeedbackCard = ({ feedback, transcript }) => {
  if (!feedback) return null;

  const scoreColor = (score) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 5) return 'text-yellow-400';
    return 'text-red-400';
  };

  const scoreBar = (score) => {
    let colorClass = 'bg-red-500';
    if (score >= 8) colorClass = 'bg-green-500';
    else if (score >= 5) colorClass = 'bg-yellow-500';
    
    return (
      <div className="w-full bg-white/10 rounded-full h-2 mt-2">
        <div className={`${colorClass} h-2 rounded-full`} style={{ width: `${score * 10}%` }}></div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 border-l-4 border-l-primary-500">
        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
          <MessageSquare size={20} className="text-primary-400" /> Your Transcript
        </h3>
        <p className="text-gray-300 italic bg-white/5 p-4 rounded-lg">"{transcript}"</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-green-400" /> Scores
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Fluency', score: feedback.fluencyScore },
              { label: 'Grammar', score: feedback.grammarScore },
              { label: 'Confidence', score: feedback.confidenceScore },
              { label: 'Clarity', score: feedback.clarityScore },
              { label: 'Relevance', score: feedback.relevanceScore }
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">{item.label}</span>
                  <span className={`font-bold ${scoreColor(item.score)}`}>{item.score}/10</span>
                </div>
                {scoreBar(item.score)}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-3">Overall Summary</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{feedback.overallSummary}</p>
          </div>
          
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-3">Detailed Feedback</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{feedback.feedbackText}</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 border-l-4 border-l-yellow-500">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <AlertCircle size={20} className="text-yellow-400" /> Areas for Improvement
        </h3>
        <ul className="space-y-2">
          {feedback.suggestions?.map((suggestion, idx) => (
            <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
              <ChevronRight size={16} className="text-yellow-500 mt-0.5 shrink-0" />
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FeedbackCard;
