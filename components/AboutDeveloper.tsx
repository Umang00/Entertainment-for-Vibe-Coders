
import React from 'react';
import { Github, Linkedin, Mail, Globe, Sparkles, MapPin, ArrowUpRight } from 'lucide-react';

export const AboutDeveloper: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_#1e293b_0%,_#0b0f19_70%)] -z-10"></div>
      
      <div className="max-w-2xl w-full bg-[#131722] border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl relative">
        {/* Glow Effect */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start gap-8">
          
          {/* Avatar / Icon Placeholder */}
          <div className="shrink-0 relative">
             <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
               <span className="text-3xl font-black text-white tracking-tighter">UT</span>
             </div>
             <div className="absolute -bottom-3 -right-3 bg-gray-900 border border-gray-700 p-2 rounded-lg text-yellow-400 shadow-md">
               <Sparkles size={16} fill="currentColor" />
             </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Umang Thakkar</h2>
            <p className="text-blue-400 font-medium mb-4 flex items-center gap-2">
              AI Product Manager & Builder
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-8 text-sm md:text-base">
              I bridge the gap between complex algorithms and human-centric design. 
              My passion lies in building AI-powered tools that don't just "work," but actually resonate with users. 
              Waiting Room was built to turn those frustrating waiting moments into a playground for developers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a 
                href="https://umang-thakkar-ai-product-manager.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/50 transition-all group"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <Globe size={18} />
                </div>
                <div className="flex-1">
                  <span className="block text-gray-200 font-medium text-sm">Portfolio</span>
                  <span className="text-gray-500 text-xs">View my work</span>
                </div>
                <ArrowUpRight size={14} className="text-gray-600 group-hover:text-white" />
              </a>

              <a 
                href="https://www.linkedin.com/in/umang-thakkar-90a4a5164/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/50 transition-all group"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <Linkedin size={18} />
                </div>
                <div className="flex-1">
                  <span className="block text-gray-200 font-medium text-sm">LinkedIn</span>
                  <span className="text-gray-500 text-xs">Let's connect</span>
                </div>
                <ArrowUpRight size={14} className="text-gray-600 group-hover:text-white" />
              </a>

              <a 
                href="mailto:umangthakkar005@gmail.com" 
                className="flex items-center gap-3 p-4 rounded-xl bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/50 transition-all group md:col-span-2"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <Mail size={18} />
                </div>
                <div className="flex-1">
                  <span className="block text-gray-200 font-medium text-sm">Email Me</span>
                  <span className="text-gray-500 text-xs">umangthakkar005@gmail.com</span>
                </div>
                <ArrowUpRight size={14} className="text-gray-600 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
