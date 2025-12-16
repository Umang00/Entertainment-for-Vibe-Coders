import React, { useState } from 'react';
import { View } from './types';
import { Navigation } from './components/Navigation';
import { TriviaGame } from './components/TriviaGame';
import { WhackABug } from './components/WhackABug';
import { Roast } from './components/Roast';
import { StartupRoulette } from './components/StartupRoulette';
import { ZenMode } from './components/ZenMode';
import { TheVoid } from './components/TheVoid';
import { Gamepad2, Flame, Rocket, BrainCircuit, Wind, Eye } from 'lucide-react';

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

  const renderView = () => {
    switch (currentView) {
      case View.HOME: return <Dashboard onNavigate={setCurrentView} />;
      case View.TRIVIA: return <TriviaGame />;
      case View.WHACK_A_BUG: return <WhackABug />;
      case View.ROAST: return <Roast />;
      case View.STARTUP: return <StartupRoulette />;
      case View.ZEN: return <ZenMode />;
      case View.VOID: return <TheVoid />;
      default: return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0b0f19] text-gray-200 overflow-hidden font-sans selection:bg-pink-500/30">
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-grow h-full overflow-y-auto relative scroll-smooth bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#171e2e] via-[#0b0f19] to-[#0b0f19]">
         {renderView()}
      </main>
    </div>
  );
}