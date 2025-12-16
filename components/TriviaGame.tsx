
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { audioService } from '../services/audioService';
import { TriviaQuestion } from '../types';
import { BrainCircuit, Check, X, ArrowRight, Dna, Volume2, VolumeX } from 'lucide-react';

export const TriviaGame: React.FC = () => {
  const [question, setQuestion] = useState<TriviaQuestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [muted, setMuted] = useState(() => localStorage.getItem('ct_muted') === 'true');

  const fetchNewQuestion = async () => {
    setLoading(true);
    setSelectedOption(null);
    try {
      const q = await geminiService.getTriviaQuestion();
      setQuestion(q);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewQuestion();
  }, []);

  useEffect(() => {
    audioService.setMuted(muted);
    localStorage.setItem('ct_muted', muted.toString());
  }, [muted]);

  const handleSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (question && index === question.correctAnswerIndex) {
      setStreak(s => s + 1);
      audioService.playTriviaCorrect();
    } else {
      setStreak(0);
      audioService.playTriviaWrong();
    }
  };

  return (
    <div className="w-full h-full relative">
      {/* Sound Control - Now relative to the full viewport */}
      <button 
        onClick={() => setMuted(!muted)}
        className="absolute top-6 right-6 p-2 rounded-full bg-black/30 text-white/50 hover:text-white hover:bg-black/50 transition-colors backdrop-blur-sm z-50"
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Main Content Container */}
      <div className="max-w-2xl mx-auto w-full p-6 h-full flex flex-col justify-center relative">
        
        {loading && !question ? (
          <div className="flex flex-col items-center justify-center h-full text-purple-400">
            <Dna className="animate-spin mb-4" size={48} />
            <p className="font-mono text-sm tracking-widest">LOADING KNOWLEDGE BASE...</p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-8 mt-8 md:mt-0">
              <div className="flex items-center gap-2 text-purple-400">
                <BrainCircuit size={28} />
                <h2 className="text-xl font-bold tracking-tight">Geek Trivia</h2>
              </div>
              <div className="bg-purple-900/20 border border-purple-500/30 px-4 py-1 rounded-full text-sm font-mono text-purple-200">
                Streak: {streak}
              </div>
            </div>

            <div className="bg-[#161b28] border border-gray-800 p-8 rounded-2xl shadow-xl relative overflow-hidden">
              {/* Background Accent */}
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl"></div>
              
              {loading ? (
                 <div className="h-64 flex items-center justify-center text-gray-500 animate-pulse">
                   Fetching next question...
                 </div>
              ) : question ? (
                <>
                  <h3 className="text-xl md:text-2xl font-medium text-white mb-8 leading-relaxed">
                    {question.question}
                  </h3>

                  <div className="grid grid-cols-1 gap-3">
                    {question.options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === question.correctAnswerIndex;
                      const isRevealed = selectedOption !== null;

                      let stateClass = "border-gray-700 bg-[#1e2536] hover:bg-[#252d40] text-gray-300";
                      
                      if (isRevealed) {
                        if (isCorrect) stateClass = "border-green-500/50 bg-green-500/10 text-green-200";
                        else if (isSelected) stateClass = "border-red-500/50 bg-red-500/10 text-red-200";
                        else stateClass = "border-gray-800 bg-[#161b28] text-gray-600 opacity-50";
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => handleSelect(idx)}
                          disabled={isRevealed}
                          className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-200 font-medium relative group ${stateClass}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{opt}</span>
                            {isRevealed && isCorrect && <Check size={20} className="text-green-500" />}
                            {isRevealed && isSelected && !isCorrect && <X size={20} className="text-red-500" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}
            </div>

            {/* Explanation & Next Button */}
            <div className={`mt-6 transition-all duration-500 ${selectedOption !== null ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
              {question && selectedOption !== null && (
                <div className="bg-gray-800/50 p-4 rounded-lg border-l-4 border-blue-500 text-gray-300 text-sm mb-4 leading-relaxed">
                  <span className="text-blue-400 font-bold block mb-1">Did you know?</span>
                  {question.explanation}
                </div>
              )}
              
              <button
                onClick={fetchNewQuestion}
                className="w-full py-4 bg-white text-black hover:bg-gray-200 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-white/5"
              >
                Next Question <ArrowRight size={20} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
