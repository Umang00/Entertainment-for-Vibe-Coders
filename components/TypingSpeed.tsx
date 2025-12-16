import React, { useState, useEffect, useRef } from 'react';
import { geminiService } from '../services/geminiService';
import { TypingSnippet } from '../types';
import { Play, RotateCcw, Award } from 'lucide-react';

export const TypingSpeed: React.FC = () => {
  const [snippet, setSnippet] = useState<TypingSnippet | null>(null);
  const [userInput, setUserInput] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'PLAYING' | 'FINISHED'>('IDLE');
  const [startTime, setStartTime] = useState<number>(0);
  const [wpm, setWpm] = useState(0);
  const [loading, setLoading] = useState(false);
  
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const fetchSnippet = async () => {
    setLoading(true);
    setStatus('IDLE');
    setUserInput('');
    setWpm(0);
    try {
      const data = await geminiService.getTypingSnippet();
      setSnippet(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSnippet();
  }, []);

  useEffect(() => {
    if (status === 'PLAYING' && snippet) {
      // Check for completion
      if (userInput === snippet.code) {
        const endTime = Date.now();
        const durationMinutes = (endTime - startTime) / 60000;
        const words = snippet.code.length / 5; // Standard WPM calculation
        setWpm(Math.round(words / durationMinutes));
        setStatus('FINISHED');
      }
    }
  }, [userInput, status, snippet, startTime]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (status === 'IDLE') {
      setStatus('PLAYING');
      setStartTime(Date.now());
    }
    setUserInput(val);
  };

  // Render text with highlighting
  const renderCode = () => {
    if (!snippet) return null;
    return snippet.code.split('').map((char, index) => {
      let color = 'text-gray-500';
      if (index < userInput.length) {
        color = userInput[index] === char ? 'text-green-400' : 'text-red-500 bg-red-900/30';
      } else if (index === userInput.length) {
        color = 'text-blue-400 underline decoration-blue-500 decoration-2 underline-offset-4'; // Cursor
      }
      
      return (
        <span key={index} className={color}>{char}</span>
      );
    });
  };

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto w-full p-4">
       <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-200 flex items-center gap-2">
          <Award className="text-yellow-500" />
          APM Trainer
        </h2>
        {status === 'FINISHED' && (
           <div className="text-2xl font-bold text-green-400 animate-pulse">
             {wpm} WPM
           </div>
        )}
      </div>

      <div className="flex-grow flex flex-col gap-6">
        {loading ? (
           <div className="flex-grow flex items-center justify-center text-gray-500 font-mono">
             Fetching snippet from repo...
           </div>
        ) : (
          <>
            <div className="bg-[#1e1e1e] p-2 rounded text-xs text-gray-400 font-mono border-b border-gray-700 w-fit">
              Language: {snippet?.language}
            </div>

            <div className="relative bg-[#1e1e1e] rounded-lg border border-gray-700 p-6 shadow-inner min-h-[200px] font-mono text-lg leading-relaxed whitespace-pre-wrap select-none" onClick={() => inputRef.current?.focus()}>
              {renderCode()}
              
              <textarea
                ref={inputRef}
                value={userInput}
                onChange={handleInputChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-default resize-none"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
                disabled={status === 'FINISHED'}
              />
            </div>
            
            {status === 'IDLE' && (
               <div className="text-center text-gray-500 text-sm animate-pulse">
                 Start typing to begin...
               </div>
            )}

            <div className="flex justify-center mt-auto">
              <button
                onClick={fetchSnippet}
                className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded border border-gray-600 transition-colors"
              >
                {status === 'FINISHED' ? <RotateCcw size={18} /> : <Play size={18} />}
                {status === 'FINISHED' ? 'Next Snippet' : 'Reset Snippet'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};