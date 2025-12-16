import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Bug, Skull, Play, RotateCcw, Zap, Shield, Swords, Flame, Volume2, VolumeX } from 'lucide-react';

interface GameBug {
  id: number;
  x: number;
  y: number;
  type: 'syntax' | 'logic' | 'runtime';
  life: number;
}

type DifficultyLevel = 'EASY' | 'MEDIUM' | 'HARD' | 'INSANE';

const DIFFICULTY_CONFIG: Record<DifficultyLevel, { label: string; interval: number; duration: number; color: string; multiplier: number; icon: React.ReactNode }> = {
  EASY: { 
    label: 'Intern', 
    interval: 1000, 
    duration: 30, 
    color: 'bg-green-500', 
    multiplier: 1,
    icon: <Shield size={18} />
  },
  MEDIUM: { 
    label: 'Junior', 
    interval: 700, 
    duration: 45, 
    color: 'bg-blue-500', 
    multiplier: 1.5,
    icon: <Swords size={18} />
  },
  HARD: { 
    label: 'Senior', 
    interval: 500, 
    duration: 60, 
    color: 'bg-orange-500', 
    multiplier: 2.5,
    icon: <Zap size={18} />
  },
  INSANE: { 
    label: '10x Dev', 
    interval: 300, 
    duration: 60, 
    color: 'bg-red-600', 
    multiplier: 4,
    icon: <Flame size={18} />
  }
};

// Sound Engine
const createSoundEngine = () => {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  const playTone = (freq: number, type: OscillatorType, duration: number, vol = 0.1) => {
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const playNoise = (duration: number) => {
    if (ctx.state === 'suspended') ctx.resume();
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    noise.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  };

  return {
    splat: () => {
      playTone(150, 'sawtooth', 0.1, 0.1);
      playNoise(0.1);
    },
    tick: () => {
      playTone(800, 'square', 0.05, 0.05);
    },
    gameOver: () => {
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(50, ctx.currentTime + 1);
      osc.type = 'sawtooth';
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1);
    }
  };
};

export const WhackABug: React.FC = () => {
  const [bugs, setBugs] = useState<GameBug[]>([]);
  const bugsRef = useRef<GameBug[]>([]); // Ref to access bugs in timer callback
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'GAME_OVER'>('IDLE');
  const [timeLeft, setTimeLeft] = useState(30);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('MEDIUM');
  const [penalty, setPenalty] = useState(0);
  const [muted, setMuted] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const lastSpawnTime = useRef<number>(0);
  const soundEngine = useRef<ReturnType<typeof createSoundEngine> | null>(null);

  useEffect(() => {
    bugsRef.current = bugs;
  }, [bugs]);

  const initAudio = () => {
    if (!soundEngine.current) {
      soundEngine.current = createSoundEngine();
    }
  };

  const playSound = (type: 'splat' | 'tick' | 'gameOver') => {
    if (muted || !soundEngine.current) return;
    soundEngine.current[type]();
  };

  const startGame = () => {
    initAudio();
    setScore(0);
    setPenalty(0);
    setBugs([]);
    setTimeLeft(DIFFICULTY_CONFIG[difficulty].duration);
    setGameState('PLAYING');
    lastSpawnTime.current = Date.now();
  };

  const handleGameOver = useCallback(() => {
    setGameState('GAME_OVER');
    playSound('gameOver');
    
    // Calculate Penalty
    const leftoverCount = bugsRef.current.length;
    const penaltyPerBug = 50 * DIFFICULTY_CONFIG[difficulty].multiplier;
    const totalPenalty = Math.floor(leftoverCount * penaltyPerBug);
    
    setPenalty(totalPenalty);
    setScore(prev => prev - totalPenalty);
  }, [difficulty, muted]);

  // Timer Effect - Handles Ticking and End Game check
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    if (timeLeft === 0) {
      handleGameOver();
      return;
    }

    // Play tick sound (except at start)
    if (timeLeft < DIFFICULTY_CONFIG[difficulty].duration) {
       playSound('tick');
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameState, handleGameOver, difficulty]);

  // Game Loop - Spawning logic
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const config = DIFFICULTY_CONFIG[difficulty];
    const spawnInterval = config.interval; 

    const gameLoop = () => {
      const now = Date.now();
      
      if (now - lastSpawnTime.current > spawnInterval) {
        if (containerRef.current) {
          const { width, height } = containerRef.current.getBoundingClientRect();
          const padding = 40;
          const newBug: GameBug = {
            id: now,
            x: Math.random() * (width - padding * 2) + padding,
            y: Math.random() * (height - padding * 2) + padding,
            type: Math.random() > 0.8 ? 'runtime' : (Math.random() > 0.5 ? 'logic' : 'syntax'),
            life: 100
          };
          setBugs(prev => [...prev, newBug]);
          lastSpawnTime.current = now;
        }
      }
      requestRef.current = requestAnimationFrame(gameLoop);
    };

    requestRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameState, difficulty]);

  const whack = (id: number) => {
    playSound('splat');
    const points = 100 * DIFFICULTY_CONFIG[difficulty].multiplier;
    setScore(prev => prev + Math.floor(points));
    setBugs(prev => prev.filter(b => b.id !== id));
  };

  return (
    <div className="flex flex-col h-full w-full relative bg-[#0f172a] overflow-hidden select-none">
      {/* HUD */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-[#0f172a] to-transparent pointer-events-none">
        <div className="flex flex-col">
          <span className="text-gray-400 text-xs font-mono uppercase tracking-widest">Score</span>
          <span className={`text-3xl font-black font-mono transition-colors duration-300 ${score < 0 ? 'text-red-500' : 'text-white'}`}>
            {score.toLocaleString()}
          </span>
        </div>
        
        {/* Difficulty & Sound Controls */}
        <div className="flex items-center gap-4 pointer-events-auto">
           {gameState === 'PLAYING' && (
             <div className={`px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-widest shadow-lg ${DIFFICULTY_CONFIG[difficulty].color}`}>
               {DIFFICULTY_CONFIG[difficulty].label}
             </div>
           )}
           <button onClick={() => setMuted(!muted)} className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white transition-colors">
             {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
           </button>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-gray-400 text-xs font-mono uppercase tracking-widest">Time</span>
          <span className={`text-3xl font-black font-mono ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-blue-400'}`}>
            0:{timeLeft.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Game Area */}
      <div ref={containerRef} className="flex-grow relative cursor-crosshair">
        {gameState === 'IDLE' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0f172a]/90 z-20 backdrop-blur-sm p-6">
            <Bug size={64} className="text-green-500 mb-4 animate-bounce" />
            <h2 className="text-4xl font-black text-white mb-2 tracking-tight">BUG SMASHER</h2>
            <p className="text-gray-400 mb-8 max-w-md text-center">
              Clear the bugs before the deadline. Unfixed bugs will cost you points!
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 w-full max-w-2xl">
              {(Object.keys(DIFFICULTY_CONFIG) as DifficultyLevel[]).map((level) => {
                 const config = DIFFICULTY_CONFIG[level];
                 const isSelected = difficulty === level;
                 return (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      isSelected 
                        ? `${config.color} border-white text-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]` 
                        : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-500 hover:bg-gray-800'
                    }`}
                  >
                    <div className="mb-2">{config.icon}</div>
                    <span className="font-bold text-sm uppercase">{config.label}</span>
                    <span className="text-[10px] opacity-70 mt-1">x{config.multiplier} Score</span>
                  </button>
                 );
              })}
            </div>

            <button 
              onClick={startGame}
              className="group relative px-10 py-5 bg-white text-black font-black text-xl rounded-full transition-all transform hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              <span className="flex items-center gap-2">
                <Play size={24} fill="currentColor" /> START DEBUGGING
              </span>
            </button>
          </div>
        )}

        {gameState === 'GAME_OVER' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0f172a]/95 z-20 backdrop-blur-md">
            <Skull size={64} className="text-red-500 mb-4" />
            <h2 className="text-4xl font-black text-white mb-2">DEPLOYMENT FAILED</h2>
            
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 mb-8 text-center min-w-[300px]">
              <div className="mb-4">
                <span className="text-gray-400 text-sm uppercase tracking-widest">Final Score</span>
                <div className={`text-4xl font-black ${score < 0 ? 'text-red-500' : 'text-green-400'}`}>{score}</div>
              </div>
              
              {penalty > 0 && (
                <div className="pt-4 border-t border-gray-700">
                  <div className="text-red-400 font-bold text-lg mb-1">
                    -{penalty} Points
                  </div>
                  <div className="text-gray-500 text-xs uppercase tracking-wider">
                     Penalty for {bugsRef.current.length} Leftover Bugs
                  </div>
                </div>
              )}
            </div>
            
            <button 
              onClick={() => setGameState('IDLE')}
              className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            >
              <RotateCcw size={20} /> MAIN MENU
            </button>
          </div>
        )}

        {/* Bugs */}
        {bugs.map((bug) => (
          <button
            key={bug.id}
            onMouseDown={() => whack(bug.id)}
            style={{
              left: bug.x,
              top: bug.y,
              animation: `popIn ${Math.max(0.2, 0.4 - (DIFFICULTY_CONFIG[difficulty].multiplier * 0.05))}s cubic-bezier(0.175, 0.885, 0.32, 1.275)`
            }}
            className="absolute p-2 rounded-full hover:scale-110 active:scale-95 transition-transform"
          >
            <Bug 
              size={Math.max(24, 40 - (DIFFICULTY_CONFIG[difficulty].multiplier * 2))} // Smaller bugs on harder levels
              className={`
                ${bug.type === 'syntax' ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]' : ''}
                ${bug.type === 'logic' ? 'text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.6)]' : ''}
                ${bug.type === 'runtime' ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]' : ''}
              `} 
              fill="currentColor"
              fillOpacity={0.2}
            />
          </button>
        ))}
      </div>
      
      <style>{`
        @keyframes popIn {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};