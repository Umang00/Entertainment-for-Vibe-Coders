
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { View } from './types';
import { Navigation } from './components/Navigation';
import { Gamepad2, Flame, Rocket, BrainCircuit, Wind, Eye } from 'lucide-react';
import { getGeminiRuntimeConfig, subscribeGeminiConfig } from './services/geminiService';
import { isExtensionHost, requestExtensionSetApiKey } from './services/hostBridge';

const TriviaGame = lazy(async () => ({ default: (await import('./components/TriviaGame')).TriviaGame }));
const WhackABug = lazy(async () => ({ default: (await import('./components/WhackABug')).WhackABug }));
const Roast = lazy(async () => ({ default: (await import('./components/Roast')).Roast }));
const StartupRoulette = lazy(async () => ({ default: (await import('./components/StartupRoulette')).StartupRoulette }));
const ZenMode = lazy(async () => ({ default: (await import('./components/ZenMode')).ZenMode }));
const TheVoid = lazy(async () => ({ default: (await import('./components/TheVoid')).TheVoid }));
const AboutDeveloper = lazy(async () => ({ default: (await import('./components/AboutDeveloper')).AboutDeveloper }));

// --- Boss Mode Component ---
const FakeTerminal: React.FC = () => {
  const [lines, setLines] = useState<string[]>([
    "root@dev-station:~/projects/core-engine# make build",
    "[0%] Checking dependencies...",
    "[5%] Loading configuration from /etc/config.json",
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const logs = [
      "INFO: Optimizing graphics pipeline...",
      "WARN: Deprecated API usage in module 'legacy_auth'",
      "Compiling src/main.cpp...",
      "Compiling src/utils/helper.cpp...",
      "Compiling src/network/socket_manager.cpp...",
      "[25%] Objects linked successfully",
      "npm WARN deprecated core-js@2.6.12: Please upgrade to version 3",
      "Downloading binary artifacts (45MB)...",
      "........................................",
      "Verifying checksums... OK",
      "[INFO] Garbage collector run: 12ms",
      "Allocating memory block 0x004F3A...",
      "Running unit tests...",
      "Test suite 'Auth' passed (34/34)",
      "Test suite 'Database' passed (12/12)",
      "Test suite 'UI' failed (1/50) - Retrying...",
      "WARN: Memory usage high (89%)",
      "Clearing cache...",
      "Rebuilding index...",
      "Fetching remote origin...",
      "Merge conflict in src/App.tsx (auto-resolved)",
      "Deploying to staging environment...",
      "Waiting for cluster to be ready...",
      "[99%] Finalizing build...",
    ];

    const interval = setInterval(() => {
      setLines((prev) => {
        const newLine = logs[Math.floor(Math.random() * logs.length)];
        const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
        return [...prev.slice(-20), `[${timestamp}] ${newLine}`];
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  return (
    <div className="fixed inset-0 bg-black text-green-500 font-mono text-sm p-4 z-[9999] overflow-hidden leading-snug">
      {lines.map((line, i) => (
        <div key={i} className="break-all whitespace-pre-wrap font-mono opacity-90">
          {line}
        </div>
      ))}
      <div className="animate-pulse">_</div>
      <div ref={endRef} />
    </div>
  );
};

const Dashboard: React.FC<{ onNavigate: (v: View) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-8 max-w-6xl mx-auto w-full flex flex-col justify-center min-h-screen pb-20">
      <header className="mb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">
          WAITING<span className="text-blue-500">.ROOM</span>
        </h1>
        <p className="text-gray-400 text-xl font-light max-w-2xl mx-auto">
          The code is compiling. The AI is hallucinating. <br/>
          Stop pretending to work and kill some time.
        </p>
        
        <div className="mt-10 flex justify-center">
           <div className="group relative bg-gray-900/40 hover:bg-[#1a202e] border border-gray-800/60 hover:border-blue-500/50 px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)] cursor-default backdrop-blur-sm">
              <p className="text-gray-500 font-mono text-sm md:text-base tracking-wide flex items-center gap-3 group-hover:text-gray-200 transition-colors duration-300">
                  Never get caught by your manager, press 
                  <span className="px-2 py-1 bg-gray-800 border-b-2 border-gray-700 rounded text-gray-300 font-bold text-xs shadow-sm group-hover:border-blue-500 group-hover:text-blue-400 group-hover:bg-blue-900/30 transition-all duration-300 transform group-hover:-translate-y-0.5">ESC</span> 
                  for boss mode.
              </p>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Whack-a-Bug */}
        <div 
          onClick={() => onNavigate(View.WHACK_A_BUG)}
          className="group relative bg-[#131722] hover:bg-[#1a202e] border border-gray-800 p-8 rounded-3xl cursor-pointer transition-all hover:border-green-500/50 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Gamepad2 size={120} />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6 text-green-400 group-hover:scale-110 transition-transform">
               <Gamepad2 size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Bug Smash</h3>
            <p className="text-gray-400 font-medium">Vent your frustration on innocent software bugs.</p>
          </div>
        </div>

        {/* Card 2: Startup Roulette */}
        <div 
           onClick={() => onNavigate(View.STARTUP)}
           className="group relative bg-[#131722] hover:bg-[#1a202e] border border-gray-800 p-8 rounded-3xl cursor-pointer transition-all hover:border-purple-500/50 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Rocket size={120} />
          </div>
           <div className="relative z-10">
            <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
               <Rocket size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Startup Generator</h3>
            <p className="text-gray-400 font-medium">Unique, edgy, and untapped market opportunities.</p>
          </div>
        </div>

        {/* Card 3: Roast Master */}
        <div 
           onClick={() => onNavigate(View.ROAST)}
           className="group relative bg-[#131722] hover:bg-[#1a202e] border border-gray-800 p-8 rounded-3xl cursor-pointer transition-all hover:border-orange-500/50 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Flame size={120} />
          </div>
           <div className="relative z-10">
            <div className="w-12 h-12 bg-orange-500/20 rounded-2xl flex items-center justify-center mb-6 text-orange-400 group-hover:scale-110 transition-transform">
               <Flame size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Roast Master</h3>
            <p className="text-gray-400 font-medium">Get absolutely destroyed by an AI. Type in "My Code".</p>
          </div>
        </div>

        {/* Card 4: Trivia */}
        <div 
           onClick={() => onNavigate(View.TRIVIA)}
           className="group relative bg-[#131722] hover:bg-[#1a202e] border border-gray-800 p-8 rounded-3xl cursor-pointer transition-all hover:border-blue-500/50 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <BrainCircuit size={120} />
          </div>
           <div className="relative z-10">
            <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
               <BrainCircuit size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Geek Trivia</h3>
            <p className="text-gray-400 font-medium">Test your knowledge on things that actually matter.</p>
          </div>
        </div>

        {/* Card 5: The Void (New) */}
        <div 
           onClick={() => onNavigate(View.VOID)}
           className="group relative bg-[#131722] hover:bg-[#1a202e] border border-gray-800 p-8 rounded-3xl cursor-pointer transition-all hover:border-purple-600/50 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Eye size={120} />
          </div>
           <div className="relative z-10">
            <div className="w-12 h-12 bg-purple-600/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
               <Eye size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">The Void</h3>
            <p className="text-gray-400 font-medium">Random chaos. Gossip, dark facts, and spicy confessions.</p>
          </div>
        </div>

        {/* Card 6: Zen Mode */}
        <div 
           onClick={() => onNavigate(View.ZEN)}
           className="group relative bg-[#131722] hover:bg-[#1a202e] border border-gray-800 p-8 rounded-3xl cursor-pointer transition-all hover:border-teal-500/50 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wind size={120} />
          </div>
           <div className="relative z-10">
            <div className="w-12 h-12 bg-teal-500/20 rounded-2xl flex items-center justify-center mb-6 text-teal-400 group-hover:scale-110 transition-transform">
               <Wind size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Zen Mode</h3>
            <p className="text-gray-400 font-medium">Breathe. Touch grass (virtually). Reset your mental stack.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [bossMode, setBossMode] = useState(false);
  const [showApiHelp, setShowApiHelp] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean>(() => {
    const key = getGeminiRuntimeConfig().apiKey;
    return Boolean(key && key.trim().length > 0);
  });

  // Boss Mode Trigger
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBossMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    return subscribeGeminiConfig((config) => {
      const key = config.apiKey;
      setHasApiKey(Boolean(key && key.trim().length > 0));
    });
  }, []);

  const handleSetApiKey = () => {
    if (isExtensionHost()) {
      requestExtensionSetApiKey();
      return;
    }
    setShowApiHelp((prev) => !prev);
  };

  const renderView = () => {
    switch (currentView) {
      case View.HOME: return <Dashboard onNavigate={setCurrentView} />;
      case View.TRIVIA: return <TriviaGame />;
      case View.WHACK_A_BUG: return <WhackABug />;
      case View.ROAST: return <Roast />;
      case View.STARTUP: return <StartupRoulette />;
      case View.ZEN: return <ZenMode />;
      case View.VOID: return <TheVoid />;
      case View.ABOUT: return <AboutDeveloper />;
      default: return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  if (bossMode) {
    return <FakeTerminal />;
  }

  return (
    <div className="flex h-screen bg-[#0b0f19] text-gray-200 overflow-hidden font-sans selection:bg-pink-500/30">
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-grow h-full overflow-y-auto relative scroll-smooth bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#171e2e] via-[#0b0f19] to-[#0b0f19]">
         {!hasApiKey && (
           <div className="sticky top-0 z-20 px-4 pt-4">
             <div className="mx-auto max-w-6xl rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-amber-100 backdrop-blur-sm">
               <div className="flex flex-wrap items-center justify-between gap-3">
                 <p>
                   API key missing. AI features are running with fallback responses. Add `GEMINI_API_KEY` in `.env` (web) or set key on first extension run.
                 </p>
                 <button
                   type="button"
                   onClick={handleSetApiKey}
                   className="rounded-md border border-amber-300/60 bg-amber-300/15 px-3 py-1.5 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-300/30"
                 >
                   Set API Key
                 </button>
               </div>
               {!isExtensionHost() && showApiHelp && (
                 <div className="mt-3 rounded-lg border border-amber-300/30 bg-black/20 p-3 text-sm">
                   <p className="mb-2">
                     Create `.env` in project root and add:
                   </p>
                   <pre className="overflow-x-auto rounded bg-black/30 p-2 text-xs text-amber-50">
GEMINI_API_KEY=your_key_here
GEMINI_MODEL_FLASH=gemini-3.1-flash-lite-preview
                   </pre>
                   <a
                     href="https://ai.google.dev/gemini-api/docs/api-key"
                     target="_blank"
                     rel="noreferrer"
                     className="mt-2 inline-block underline underline-offset-2 hover:text-amber-200"
                   >
                     Open Gemini API key docs
                   </a>
                 </div>
               )}
             </div>
           </div>
         )}
         <Suspense
           fallback={
             <div className="h-full w-full flex items-center justify-center text-gray-400 font-mono text-sm tracking-wider">
               Loading module...
             </div>
           }
         >
           {renderView()}
         </Suspense>
      </main>
    </div>
  );
}
