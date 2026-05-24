import { useState, useRef } from 'react';
import { Mic, Square, Loader } from 'lucide-react';

const VoiceRecorder = ({ onRecordingComplete, isProcessing }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        
        // Stop all tracks to release mic
        stream.getTracks().forEach(track => track.stop());
        
        onRecordingComplete(audioBlob);
        clearInterval(timerRef.current);
        setTime(0);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      
      timerRef.current = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);

    } catch (err) {
      console.error('Error accessing microphone', err);
      alert('Could not access microphone. Please ensure permissions are granted.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 glass-card border border-primary-500/30">
      <div className={`w-32 h-32 rounded-full flex items-center justify-center mb-6 transition-all duration-300 ${isRecording ? 'bg-red-500/20 animate-recording shadow-[0_0_30px_rgba(239,68,68,0.4)] border-2 border-red-500/50' : 'bg-primary-500/10 border-2 border-primary-500/30'}`}>
        {isRecording ? (
          <Mic size={48} className="text-red-500" />
        ) : (
          <Mic size={48} className="text-primary-400" />
        )}
      </div>
      
      <div className="text-3xl font-mono mb-8 text-white tracking-widest">
        {formatTime(time)}
      </div>

      <div className="flex gap-4">
        {!isRecording ? (
          <button 
            onClick={startRecording} 
            disabled={isProcessing}
            className={`btn-primary px-8 py-3 flex items-center gap-2 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isProcessing ? <Loader className="animate-spin" /> : <Mic />}
            {isProcessing ? 'Analyzing...' : 'Start Recording'}
          </button>
        ) : (
          <button 
            onClick={stopRecording} 
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-8 rounded-xl transition-all duration-300 flex items-center gap-2"
          >
            <Square size={18} fill="currentColor" /> Stop Recording
          </button>
        )}
      </div>
      {isProcessing && (
        <p className="mt-6 text-primary-400 animate-pulse text-sm">Uploading and analyzing your response with AI...</p>
      )}
    </div>
  );
};

export default VoiceRecorder;
