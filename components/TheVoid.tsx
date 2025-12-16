
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { audioService } from '../services/audioService';
import { Eye, Volume2, VolumeX, Sparkles } from 'lucide-react';

export const TheVoid: React.FC = () => {
  const [content, setContent] = useState<string | null>(null);
  const [displayedText, setDisplayedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [muted, setMuted] = useState(() => localStorage.getItem('ct_muted') === 'true');

  useEffect(() => {
    audioService.setMuted(muted);
    localStorage.setItem('ct_muted', muted.toString());
  }, [muted]);

  // Typewriter Effect Logic
  useEffect(() => {
    if (!content) return;
    
    let i = 0;
    setDisplayedText('');
    
    const interval = setInterval(() => {
      setDisplayedText(content.substring(0, i + 1));
      i++;
      if (i === content.length) {
        clearInterval(interval);
      }
    }, 40); // 40ms per character
    
    return () => {
      clearInterval(interval);
    };
  }, [content]);

  const enterTheVoid = async () => {
    setLoading(true);
    setContent(null);
    setDisplayedText('');
    audioService.playVoidEnter();
    try {
      const result = await geminiService.getVoidContent();
      setContent(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full relative overflow-hidden bg-black flex flex-col items-center justify-center">
       {/* Mute Button - Standardized Top Right */}
       <button 
        onClick={() => setMuted(!muted)}
        className="absolute top-6 right-6 p-2 rounded-full bg-black/30 text-white/50 hover:text-white hover:bg-black/50 transition-colors backdrop-blur-sm z-50 border border-white/10"
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black animate-pulse"></div>

      <div className="relative z-10 max-w-xl px-6 text-center w-full">
        
        {!content && !loading && (
          <div className="mb-12">
            <h2 className="text-3xl font-thin tracking-[0.2em] text-gray-500 uppercase mb-4">The Void</h2>
            <p className="text-gray-600 font-mono text-sm">
              Stare into the abyss. It might whisper a secret, a confession, or a spicy truth.
            </p>
          </div>
        )}

        {/* Content Container - Fixed height to minimize layout shifts during loading */}
        <div className="min-h-[250px] flex items-center justify-center mb-12">
           {loading ? (
             <div className="relative">
               <div className="absolute inset-0 bg-purple-500 blur-xl opacity-20 animate-ping"></div>
               <Eye size={64} className="text-purple-500 animate-pulse" />
             </div>
           ) : content ? (
             <div className="w-full">
               <div className="text-xl md:text-2xl font-light text-gray-200 leading-relaxed font-mono border-l-2 border-purple-500 pl-6 text-left shadow-[0_0_50px_rgba(168,85,247,0.1)] min-h-[100px]">
                 {/* Blinking cursor effect at the end of text */}
                 "{displayedText}<span className="animate-pulse text-purple-500">_</span>"
               </div>
               <div className="mt-4 text-right animate-in fade-in duration-1000 delay-500 fill-mode-forwards opacity-0" style={{ animationDelay: '1s' }}>
                 <span className="text-xs text-purple-500/50 uppercase tracking-widest">— Transmitted from the ether</span>
               </div>
             </div>
           ) : null}
        </div>

        <button
          onClick={enterTheVoid}
          disabled={loading}
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-transparent border-2 border-purple-900 rounded-full hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
           <span className="relative flex items-center gap-3">
             {loading ? <Sparkles className="animate-spin" size={20} /> : <Eye size={20} />}
             {content ? "STARE AGAIN" : "ENTER THE VOID"}
           </span>
        </button>
      </div>
    </div>
  );
};
