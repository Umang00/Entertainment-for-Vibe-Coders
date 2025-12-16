
import React from 'react';
import { View, NavItem } from '../types';
import { Terminal, Gamepad2, Flame, Rocket, BrainCircuit, Wind, Eye, User } from 'lucide-react';

interface NavigationProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const navItems: NavItem[] = [
  { id: View.HOME, label: 'Lobby', icon: <Terminal size={24} />, description: 'Main Hub' },
  { id: View.WHACK_A_BUG, label: 'Bug Smash', icon: <Gamepad2 size={24} />, description: 'Stress Relief' },
  { id: View.ROAST, label: 'Roast API', icon: <Flame size={24} />, description: 'Get Cooked' },
  { id: View.STARTUP, label: 'Ventures', icon: <Rocket size={24} />, description: 'Niche Ideas' },
  { id: View.TRIVIA, label: 'Geek Trivia', icon: <BrainCircuit size={24} />, description: 'Nerd Check' },
  { id: View.VOID, label: 'The Void', icon: <Eye size={24} />, description: 'Surprise Me' },
  { id: View.ZEN, label: 'Zen Mode', icon: <Wind size={24} />, description: 'Breathe' },
  { id: View.ABOUT, label: 'Developer', icon: <User size={24} />, description: 'About Me' },
];

export const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  return (
    <div className="w-16 md:w-20 bg-[#0b0f19] flex flex-col items-center py-6 border-r border-gray-800 h-full shrink-0 z-20">
      {/* Brand Logo - UT */}
      <div className="mb-8 text-blue-500 font-black text-2xl tracking-tighter cursor-pointer hover:scale-110 transition-transform duration-300" onClick={() => onNavigate(View.HOME)}>
        UT
      </div>

      <div className="flex flex-col gap-6 w-full pb-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full h-12 flex items-center justify-center transition-all duration-200 relative group shrink-0
              ${currentView === item.id 
                ? 'text-blue-400' 
                : 'text-gray-600 hover:text-gray-200'
              }`}
          >
            <div className={`absolute left-0 w-1 h-8 bg-blue-500 rounded-r-full transition-all duration-200 ${currentView === item.id ? 'opacity-100' : 'opacity-0'}`} />
            
            {item.icon}
            
            {/* Tooltip */}
            <div className="absolute left-16 bg-gray-900 text-white text-xs px-3 py-2 rounded shadow-xl border border-gray-700 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity ml-2">
              <span className="font-bold block text-blue-400 mb-0.5">{item.label}</span>
              <span className="text-gray-400 text-[10px]">{item.description}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
