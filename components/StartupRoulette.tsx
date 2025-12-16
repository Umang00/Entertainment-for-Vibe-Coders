
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { audioService } from '../services/audioService';
import { StartupIdea } from '../types';
import { Rocket, RefreshCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';

export const StartupRoulette: React.FC = () => {
  const [idea, setIdea] = useState<StartupIdea | null>(null);
  const [loading, setLoading] = useState(false);
  const [muted, setMuted] = useState(() => localStorage.getItem('ct_muted') === 'true');

  useEffect(() => {
    audioService.setMuted(muted);
    localStorage.setItem('ct_muted', muted.toString());
  }, [muted]);

  const fetchIdea = async () => {
    setLoading(true);
    audioService.playStartupSpin();
    try {
      const data = await geminiService.getStartupIdea();
      setIdea(data);
      audioService.playStartupReveal();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] relative">
      
      {/* Sound Control */}
      <button 
        onClick={() => setMuted(!muted)}
        className="absolute top-6 right-6 p-2 rounded-full bg-black/30 text-white/50 hover:text-white hover:bg-black/50 transition-colors backdrop-blur-sm"
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-purple-500/30 mb-6 transform -rotate-3">
          <Rocket size={32} className="text-white" />
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight uppercase drop-shadow-lg">
          Blue Ocean <span className="text-purple-400">Ventures</span>
        </h1>
        <p className="text-blue-100 mt-3 text-lg font-medium tracking-wide drop-shadow-md opacity-90">
          Edgy, untapped, and highly profitable ideas.
        </p>
      </div>

      <div className="relative w-full max-w-lg perspective-1000">
        {/* Main Card Container - Dark Theme */}
        <div className={`relative bg-[#111827] text-gray-100 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-gray-800 transition-all duration-500 transform ${loading ? 'rotate-x-12 scale-95 opacity-50' : 'rotate-x-0 scale-100'}`}>
          
          {/* Card Decoration - Top Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-t-2xl"></div>
          
          {/* Subtle background gradient inside card */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 to-purple-900/10 rounded-2xl pointer-events-none"></div>

          {idea ? (
            <div className="relative z-10 text-center space-y-8">
              
              {/* The Hook Pill */}
              <div className="inline-block bg-purple-500/20 text-purple-200 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border border-purple-500/30 mb-2 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                 {idea.hook}
              </div>

              <div>
                <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 leading-tight tracking-tight mb-2 filter drop-shadow-sm">
                  {idea.name}
                </h2>
              </div>
              
              <div className="w-12 h-1 bg-gray-700 mx-auto rounded-full"></div>

              <div>
                <p className="text-xl text-gray-300 font-light leading-relaxed italic">
                  "{idea.pitch}"
                </p>
              </div>

              <div className="flex items-center justify-center text-green-400 font-bold bg-green-900/20 px-6 py-3 rounded-lg border border-green-500/30 w-fit mx-auto shadow-[0_0_15px_rgba(74,222,128,0.1)]">
                 <span className="text-lg tracking-tight">{idea.valuation}</span>
              </div>
            </div>
          ) : (
            <div className="relative z-10 text-center py-16 text-gray-400 flex flex-col items-center">
              <div className="mb-6 p-4 bg-gray-800/50 rounded-full border border-gray-700 shadow-inner">
                 <Sparkles size={40} className="text-purple-400 animate-pulse" />
              </div>
              <p className="text-2xl font-bold text-gray-200 mb-2">Need a spark?</p>
              <p className="text-sm text-gray-500 font-mono tracking-wide">AI-POWERED VENTURE GENERATOR</p>
            </div>
          )}
        </div>
        
        {/* Glow effect behind card */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur-xl opacity-30 -z-10 animate-pulse"></div>
      </div>

      <button
        onClick={fetchIdea}
        disabled={loading}
        className="mt-12 group relative px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-full overflow-hidden transition-all shadow-xl hover:shadow-2xl border border-gray-700"
      >
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        <span className="flex items-center gap-3">
           <RefreshCcw size={20} className={loading ? "animate-spin" : ""} />
           {idea ? "GIVE ME ANOTHER" : "GENERATE IDEA"}
        </span>
      </button>
    </div>
  );
};
