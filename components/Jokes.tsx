import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Coffee, RefreshCw, Copy, Check } from 'lucide-react';

export const Jokes: React.FC = () => {
  const [joke, setJoke] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setCopied(false);
    try {
      const j = await geminiService.getDevJoke();
      setJoke(j);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(joke);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 max-w-2xl mx-auto w-full text-center">
      <div className="mb-8 p-4 bg-orange-900/20 rounded-full">
        <Coffee size={48} className="text-orange-400" />
      </div>

      <div className="min-h-[200px] flex items-center justify-center">
        {loading ? (
          <div className="space-y-2">
            <div className="w-64 h-4 bg-gray-800 rounded animate-pulse"></div>
            <div className="w-48 h-4 bg-gray-800 rounded animate-pulse mx-auto"></div>
          </div>
        ) : (
          <blockquote className="text-xl md:text-3xl font-light text-gray-200 leading-relaxed font-serif italic">
            "{joke}"
          </blockquote>
        )}
      </div>

      <div className="mt-12 flex gap-4">
        <button
          onClick={fetchJoke}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          Another One
        </button>
        
        <button
          onClick={handleCopy}
          disabled={loading || !joke}
          className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-full font-medium transition-all border border-gray-700"
        >
          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
};