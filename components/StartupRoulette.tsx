import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { StartupIdea } from '../types';
import { Rocket, RefreshCcw, DollarSign, Lightbulb } from 'lucide-react';

export const StartupRoulette: React.FC = () => {
  const [idea, setIdea] = useState<StartupIdea | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchIdea = async () => {
    setLoading(true);
    try {
      const data = await geminiService.getStartupIdea();
      setIdea(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-purple-500/30 mb-6 transform -rotate-3">
          <Rocket size={32} className="text-white" />
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">
          New <span className="text-purple-400">Ventures</span>
        </h1>
        <p className="text-gray-400 mt-2">Simple, actionable ideas for your next side project.</p>
      </div>

      <div className="relative w-full max-w-lg perspective-1000">
        <div className={`relative bg-white text-gray-900 rounded-xl p-8 shadow-2xl transition-all duration-500 transform ${loading ? 'rotate-x-12 scale-95 opacity-50' : 'rotate-x-0 scale-100'}`}>
          
          {/* Card Decoration */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-t-xl"></div>

          {idea ? (
            <div className="text-center space-y-6">
              
              {/* The Hook Pill */}
              <div className="inline-block bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border border-purple-200 mb-2">
                 {idea.hook}
              </div>

              <div>
                <div className="text-4xl font-black text-gray-900 leading-tight tracking-tight mb-2">{idea.name}</div>
              </div>
              
              <div className="w-16 h-1 bg-gray-200 mx-auto rounded-full"></div>

              <div>
                <p className="text-xl text-gray-600 font-medium leading-relaxed">
                  "{idea.pitch}"
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 text-green-700 font-bold bg-green-50 px-4 py-2 rounded-lg border border-green-100 w-fit mx-auto">
                 <DollarSign size={16} /> 
                 <span className="text-sm">{idea.valuation}</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400 flex flex-col items-center">
              <Lightbulb size={48} className="mb-4 text-gray-300" />
              <p className="text-lg">Need inspiration?</p>
              <p className="text-sm opacity-70">Click the button below.</p>
            </div>
          )}
        </div>
        
        {/* Glow effect behind card */}
        <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-xl opacity-20 -z-10"></div>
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