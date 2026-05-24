import { Link } from 'react-router-dom';
import { Mic, BrainCircuit, Activity } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Nail your next <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400">interview</span>
        </h1>
        <p className="text-xl text-gray-400">
          Practice with AI. Get instant, detailed feedback on your spoken answers to real interview questions.
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link to="/register" className="btn-primary text-lg px-8 py-3">Get Started for Free</Link>
          <Link to="/login" className="btn-secondary text-lg px-8 py-3">Login</Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl mt-16">
        <div className="glass-card p-6 flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-primary-500/20 rounded-full text-primary-400">
            <Mic size={32} />
          </div>
          <h3 className="text-xl font-semibold">Speak Naturally</h3>
          <p className="text-gray-400">Record your answers directly in the browser. No typing required.</p>
        </div>
        <div className="glass-card p-6 flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-secondary-500/20 rounded-full text-secondary-400">
            <BrainCircuit size={32} />
          </div>
          <h3 className="text-xl font-semibold">AI Analysis</h3>
          <p className="text-gray-400">Our advanced AI evaluates your fluency, grammar, and relevance.</p>
        </div>
        <div className="glass-card p-6 flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-green-500/20 rounded-full text-green-400">
            <Activity size={32} />
          </div>
          <h3 className="text-xl font-semibold">Track Progress</h3>
          <p className="text-gray-400">See your improvements over time with detailed dashboards.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
