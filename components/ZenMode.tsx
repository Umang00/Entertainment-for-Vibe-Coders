
import React, { useState, useEffect } from 'react';
import { Wind, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { audioService } from '../services/audioService';

export const ZenMode: React.FC = () => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [seconds, setSeconds] = useState(4);
  const [muted, setMuted] = useState(() => localStorage.getItem('ct_muted') === 'true');
  const [gameState, setGameState] = useState<'LOADING' | 'ACTIVE'>('LOADING');

  // Initial Startup
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      // 1. Start loading animation
      setGameState('LOADING');
      
      // 2. Wait for high-quality audio to be ready (Hybrid Approach)
      await audioService.preloadZenVoices();
      
      if (!mounted) return;

      // 3. Start the experience
      setGameState('ACTIVE');
      if (!muted) {
        audioService.startZenDrone();
        audioService.playZenVoice("Breathe in deeply");
      }
    };

    init();

    return () => {
      mounted = false;
      audioService.stopZenDrone();
      window.speechSynthesis.cancel();
    };
  }, []); // Run once on mount

  // Handle Mute Toggling & Persistence
  useEffect(() => {
    audioService.setMuted(muted);
    localStorage.setItem('ct_muted', muted.toString());
    
    if (!muted && gameState === 'ACTIVE') {
      audioService.startZenDrone();
    } else {
      audioService.stopZenDrone();
    }
  }, [muted, gameState]);

  // Timer & Phase Logic
  useEffect(() => {
    if (gameState !== 'ACTIVE') return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev === 1) {
          // Time to switch phase
          setPhase((current) => {
            if (current === 'Inhale') {
               audioService.playZenVoice("Hold for a moment");
               return 'Hold';
            }
            if (current === 'Hold') {
               audioService.playZenVoice("Exhale slowly");
               return 'Exhale';
            }
            // Exhale -> Inhale
            audioService.playZenVoice("Breathe in deeply");
            return 'Inhale';
          });
          return 4; 
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden bg-[#0f172a]">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] to-black z-0"></div>
      
      {/* Sound Control */}
      <button 
        onClick={() => setMuted(!muted)}
        className="absolute top-6 right-6 z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all backdrop-blur-sm border border-white/10"
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Circle Animation */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-10 text-gray-500 font-mono text-sm tracking-widest uppercase flex items-center gap-2">
            <Wind size={16} /> Zen Mode
        </div>

        {gameState === 'LOADING' ? (
          <div className="w-72 h-72 flex flex-col items-center justify-center text-teal-400/50 animate-pulse">
            <Loader2 size={48} className="animate-spin mb-4" />
            <p className="text-xs font-mono tracking-widest">CALIBRATING AUDIO...</p>
          </div>
        ) : (
          <div 
            className={`w-72 h-72 rounded-full border-8 flex items-center justify-center transition-all duration-[4000ms] ease-linear relative
              ${phase === 'Inhale' ? 'scale-125 border-blue-400 bg-blue-900/20 shadow-[0_0_100px_rgba(59,130,246,0.3)]' : ''}
              ${phase === 'Hold' ? 'scale-125 border-purple-400 bg-purple-900/20 shadow-[0_0_100px_rgba(168,85,247,0.3)]' : ''}
              ${phase === 'Exhale' ? 'scale-90 border-teal-400 bg-teal-900/20 shadow-none' : ''}
            `}
          >
             <div className="text-center z-10 pointer-events-none">
               <div className="text-6xl font-black text-white mb-2 font-mono tabular-nums">{seconds}</div>
               <div className="text-xl font-light tracking-widest text-gray-300 uppercase">{phase}</div>
             </div>
             
             {/* Inner Pulse Ring */}
             <div className={`absolute inset-0 rounded-full border-2 border-white/10 ${phase === 'Hold' ? 'animate-pulse' : ''}`}></div>
          </div>
        )}
        
        <p className="mt-16 text-gray-400 font-mono text-sm max-w-xs text-center leading-relaxed opacity-60">
          {gameState === 'LOADING' 
             ? "Synthesizing relaxation..." 
             : "Close your eyes. Listen to the voice. The bugs will still be there when you get back."}
        </p>
      </div>
    </div>
  );
};
