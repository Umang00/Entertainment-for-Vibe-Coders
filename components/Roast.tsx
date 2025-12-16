
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { audioService } from '../services/audioService';
import { Flame, Send, Sparkles, Volume2, VolumeX } from 'lucide-react';

export const Roast: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [roast, setRoast] = useState('');
  const [loading, setLoading] = useState(false);
  const [muted, setMuted] = useState(() => localStorage.getItem('ct_muted') === 'true');

  useEffect(() => {
    audioService.setMuted(muted);
    localStorage.setItem('ct_muted', muted.toString());
  }, [muted]);

  const handleRoast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    
    setLoading(true);
    setRoast('');
    audioService.playRoastProcess();
    try {
      const result = await geminiService.getRoast(topic);
      setRoast(result);
      audioService.playRoastBurn();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = ["My Code", "JavaScript", "Recruiters", "My Ex", "Dark Mode Users"];

  return (
    <div className="w-full h-full relative">
       {/* Sound Control - Now relative to full viewport */}
       <button 
        onClick={() => setMuted(!muted)}
        className="absolute top-6 right-6 p-2 rounded-full bg-black/30 text-white/50 hover:text-white hover:bg-black/50 transition-colors backdrop-blur-sm z-50"
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Main Content */}
      <div className="flex flex-col h-full w-full max-w-3xl mx-auto p-6 justify-center relative">
        <div className="text-center mb-10 mt-12 md:mt-0">
          <div className="inline-block p-4 rounded-full bg-orange-500/10 mb-4 border border-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
            <Flame size={40} className="text-orange-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Roast Master API</h2>
          <p className="text-gray-400">Warning: Emotional damage may occur.</p>
        </div>

        {/* Output Area */}
        <div className="min-h-[160px] flex items-center justify-center mb-10">
          {loading ? (
            <div className="flex items-center gap-3 text-orange-400 animate-pulse font-mono">
              <Sparkles size={20} /> Generating insult...
            </div>
          ) : roast ? (
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative bg-[#1e1e1e] p-8 rounded-lg border border-orange-500/30">
                <p className="text-xl md:text-2xl text-gray-200 font-serif italic leading-relaxed text-center">
                  "{roast}"
                </p>
              </div>
            </div>
          ) : (
            <div className="text-gray-600 italic">Enter a topic below to get scorched.</div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleRoast} className="relative max-w-xl mx-auto w-full">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., My Spaghetti Code"
            className="w-full bg-[#151b2b] border border-gray-700 text-white rounded-full py-4 pl-6 pr-14 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all shadow-inner"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={!topic.trim() || loading}
            className="absolute right-2 top-2 p-2 bg-orange-600 hover:bg-orange-500 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            <Send size={20} className={loading ? 'opacity-0' : ''} />
          </button>
        </form>

        {/* Suggestions */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => setTopic(s)}
              className="text-xs text-gray-500 hover:text-orange-400 hover:bg-orange-900/10 px-3 py-1 rounded-full border border-gray-800 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
