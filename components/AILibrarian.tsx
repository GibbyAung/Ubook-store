import React, { useState } from 'react';
import { Sparkles, Send, X, AlertCircle, RefreshCw } from 'lucide-react';
import { getBookRecommendations } from '../services/geminiService';

const AILibrarian: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResponse('');
    
    try {
        const result = await getBookRecommendations(query);
        // Heuristic: if response starts with the same generic error strings defined in service
        if (result.includes("resting right now") || result.includes("having trouble")) {
            setError(result);
        } else {
            setResponse(result);
        }
    } catch (e) {
        setError("I'm experiencing a momentary lapse. Could you try again?");
    } finally {
        setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-r from-indigo-600 to-[#1E3A8A] shadow-xl shadow-blue-500/20 text-white hover:scale-110 transition-transform flex items-center space-x-2 border border-white/20"
      >
        <Sparkles className="w-6 h-6" />
        <span className="font-bold uppercase tracking-widest text-[10px] hidden sm:inline">Ask AI Librarian</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 w-full max-w-sm px-4 sm:px-0">
      <div className="glass-card rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[500px] border border-white/10 bg-[#0f172a]/95">
        <div className="p-5 flex justify-between items-center bg-white/5 border-b border-white/5">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-500/20 rounded-xl">
                <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="font-black text-xs text-white uppercase tracking-widest">U Book AI Librarian</h3>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-white/30 hover:text-red-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 min-h-[250px] space-y-4">
          {!response && !loading && !error && (
            <div className="text-white/50 text-xs font-medium space-y-4">
              <p className="bg-white/5 p-4 rounded-2xl border border-white/5 italic">
                "Hello! I can help you find your next great read. I've read over 50,000 books in our catalog!"
              </p>
              <div className="space-y-2">
                  <p className="font-black uppercase tracking-tighter text-[9px]">Try asking:</p>
                  <button onClick={() => setQuery("Classic Burmese literature for beginners")} className="block w-full text-left p-2 rounded-lg hover:bg-white/5 transition-colors text-blue-400">"Classic Burmese literature..."</button>
                  <button onClick={() => setQuery("Self-help books for entrepreneurs")} className="block w-full text-left p-2 rounded-lg hover:bg-white/5 transition-colors text-blue-400">"Self-help books for entrepreneurs"</button>
              </div>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center h-full py-10 space-y-4">
              <div className="w-10 h-10 border-3 border-white/10 border-t-blue-400 rounded-full animate-spin"></div>
              <span className="text-[10px] font-black uppercase text-blue-400 animate-pulse tracking-widest">Scanning Catalog...</span>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center text-center space-y-4 py-6 bg-red-500/10 rounded-2xl border border-red-500/20 px-4 animate-in zoom-in-95">
                <AlertCircle className="w-10 h-10 text-red-400" />
                <p className="text-xs font-bold text-red-300 leading-relaxed uppercase tracking-tight">{error}</p>
                <button 
                    onClick={handleAsk}
                    className="flex items-center space-x-2 px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg transition-all"
                >
                    <RefreshCw className="w-3 h-3" />
                    <span>Try Again</span>
                </button>
            </div>
          )}

          {response && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div 
                  className="text-xs text-white/90 leading-relaxed space-y-4 bg-white/5 p-4 rounded-2xl border border-white/5"
                  dangerouslySetInnerHTML={{ __html: response }}
                />
                <button onClick={() => { setResponse(''); setQuery(''); setError(null); }} className="mt-4 text-[9px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-colors">Start New Chat</button>
            </div>
          )}
        </div>

        <div className="p-4 bg-white/5 border-t border-white/5 flex items-center space-x-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !loading && handleAsk()}
            placeholder="Search catalog with AI..."
            className="flex-1 bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50 transition-all"
          />
          <button 
            onClick={handleAsk}
            disabled={loading || !query.trim()}
            className="p-3 bg-blue-600 rounded-xl text-white hover:bg-blue-500 disabled:opacity-20 disabled:grayscale transition-all shadow-lg shadow-blue-500/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AILibrarian;