import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Target, TrendingUp, Award, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await api.get('/reports/me');
        setReport(data);
      } catch (error) {
        console.error('Error fetching report', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  if (loading) return <div className="text-center mt-20 text-gray-400">Loading your progress...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400">Your Progress</h1>
          <p className="text-gray-400 mt-2">Track your interview performance over time.</p>
        </div>
        <Link to="/practice" className="btn-primary">Start Practice</Link>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-primary-500">
          <div className="p-3 bg-primary-500/20 rounded-lg text-primary-400">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Total Practiced</p>
            <p className="text-2xl font-bold text-white">{report?.totalPracticed || 0}</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-secondary-500">
          <div className="p-3 bg-secondary-500/20 rounded-lg text-secondary-400">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Avg Overall Score</p>
            <p className="text-2xl font-bold text-white">{report?.averageScores?.overall?.toFixed(1) || '0.0'}/10</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-green-500">
          <div className="p-3 bg-green-500/20 rounded-lg text-green-400">
            <Award size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Fluency</p>
            <p className="text-2xl font-bold text-white">{report?.averageScores?.fluency?.toFixed(1) || '0.0'}/10</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-pink-500">
          <div className="p-3 bg-pink-500/20 rounded-lg text-pink-400">
            <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Confidence</p>
            <p className="text-2xl font-bold text-white">{report?.averageScores?.confidence?.toFixed(1) || '0.0'}/10</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
         <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-4 text-white">Score Breakdown</h3>
            <div className="space-y-4">
               {['grammar', 'clarity', 'relevance'].map(metric => (
                 <div key={metric}>
                   <div className="flex justify-between text-sm mb-1">
                     <span className="capitalize text-gray-300">{metric}</span>
                     <span className="text-gray-400">{report?.averageScores?.[metric]?.toFixed(1) || 0}/10</span>
                   </div>
                   <div className="w-full bg-white/10 rounded-full h-2">
                     <div className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full" style={{ width: `${(report?.averageScores?.[metric] || 0) * 10}%` }}></div>
                   </div>
                 </div>
               ))}
            </div>
         </div>
         <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-4 text-white">Recent Feedback</h3>
            <p className="text-gray-400 text-sm">Your recent practice sessions will appear here...</p>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
