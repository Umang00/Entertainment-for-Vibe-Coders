import React, { useState, useEffect } from 'react';
import { Wind } from 'lucide-react';

export const ZenMode: React.FC = () => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [seconds, setSeconds] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev === 1) {
          // Time to switch phase
          setPhase((current) => {
            if (current === 'Inhale') return 'Hold';
            if (current === 'Hold') return 'Exhale';
            return 'Inhale';
          });
          return 4; // Reset to 4 for next phase
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden bg-[#0f172a]">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] to-black z-0"></div>
      
      {/* Circle Animation */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-10 text-gray-500 font-mono text-sm tracking-widest uppercase flex items-center gap-2">
            <Wind size={16} /> Zen Mode
        </div>

        <div 
          className={`w-72 h-72 rounded-full border-8 flex items-center justify-center transition-all duration-[4000ms] ease-linear relative
            ${phase === 'Inhale' ? 'scale-110 border-blue-400 bg-blue-900/20 shadow-[0_0_80px_rgba(59,130,246,0.4)]' : ''}
            ${phase === 'Hold' ? 'scale-110 border-purple-400 bg-purple-900/20 shadow-[0_0_80px_rgba(168,85,247,0.4)]' : ''}
            ${phase === 'Exhale' ? 'scale-90 border-teal-400 bg-teal-900/20 shadow-none' : ''}
          `}
        >
           <div className="text-center z-10">
             <div className="text-6xl font-black text-white mb-2 font-mono tabular-nums">{seconds}</div>
             <div className="text-xl font-light tracking-widest text-gray-300 uppercase">{phase}</div>
           </div>
           
           {/* Inner Pulse Ring */}
           <div className={`absolute inset-0 rounded-full border-2 border-white/10 ${phase === 'Hold' ? 'animate-pulse' : ''}`}></div>
        </div>
        
        <p className="mt-16 text-gray-400 font-mono text-sm max-w-xs text-center leading-relaxed opacity-60">
          "Focus on your breath. <br/> The bugs will still be there when you get back."
        </p>
      </div>
    </div>
  );
};