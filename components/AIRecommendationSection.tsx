import React, { useState, useEffect } from 'react';
import { Sparkles, Send, AlertCircle, RefreshCw } from 'lucide-react';
import { getBookRecommendations, getPersonalizedRecommendations } from '../services/geminiService';

interface AIRecommendationSectionProps {
  userHistory?: string[];
  userName?: string;
}

const AIRecommendationSection: React.FC<AIRecommendationSectionProps> = ({ userHistory = [], userName }) => {
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPersonalized, setIsPersonalized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPersonalized = async () => {
      if (userHistory.length > 0 && !recommendations && !error) {
        setLoading(true);
        setIsPersonalized(true);
        try {
          const result = await getPersonalizedRecommendations(userHistory);
          if (!result) throw new Error();
          setRecommendations(result);
        } catch (e) {
          console.error(e);
          // Don't show explicit error for background personalized tasks, just stay silent
        }
        setLoading(false);
      }
    };

    fetchPersonalized();
  }, [userHistory]);

  const handleGetRecommendations = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setRecommendations(null);
    setIsPersonalized(false);
    
    try {
        const result = await getBookRecommendations(query);
        if (result.includes("resting right now") || result.includes("having trouble")) {
            setError(result);
        } else {
            setRecommendations(result);
        }
    } catch (e) {
        setError("I'm unable to connect to our AI Librarian at the moment.");
    }
    setLoading(false);
  };

  return (
    <div className="glass-card rounded-[2.5rem] p-8 md:p-12 mt-16 border border-white/10 relative overflow-hidden bg-[#0f172a]/60">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full filter blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FBC02D]/10 rounded-full filter blur-[60px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3.5 bg-blue-500/20 rounded-2xl border border-blue-500/30 shadow-inner">
              <Sparkles className="w-8 h-8 text-blue-400" />
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">
              {userName ? `Hi, ${userName.split(' ')[0]}` : 'AI Curator'}
            </h2>
          </div>
          
          <p className="text-white/60 mb-10 leading-relaxed font-medium">
            {isPersonalized 
              ? "I've analyzed your reading library to find these gems. Want something different? Just ask."
              : "Not sure where to journey next? Tell me your current mood or a favorite genre, and I'll find your next obsession."
            }
          </p>

          <div className="space-y-6">
             <div className="relative group">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleGetRecommendations()}
                  placeholder="e.g., Uplifting sci-fi set in Myanmar..."
                  className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-5 pr-32 text-white placeholder-white/20 focus:outline-none focus:bg-black/60 focus:border-blue-500/50 transition-all shadow-inner font-medium text-sm"
                />
                <button
                  onClick={handleGetRecommendations}
                  disabled={loading || !query.trim()}
                  className="absolute right-3 top-3 bottom-3 px-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-10 text-white rounded-xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center space-x-2 shadow-lg"
                >
                    {loading && !isPersonalized ? <span className="animate-pulse">Busy...</span> : <span>Ask AI</span>}
                </button>
             </div>
             
             <div className="flex flex-wrap gap-2">
                {['Cyberpunk', 'Business', 'Poetry'].map(suggestion => (
                    <button 
                        key={suggestion}
                        onClick={() => { setQuery(suggestion); }}
                        className="text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/40 border border-white/5 transition-all"
                    >
                        {suggestion}
                    </button>
                ))}
             </div>
          </div>
        </div>

        <div className="h-full min-h-[300px] bg-black/30 rounded-3xl border border-white/5 p-8 relative flex flex-col backdrop-blur-xl">
            {error ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in-95 duration-500">
                    <div className="p-4 bg-red-500/10 rounded-full">
                        <AlertCircle className="w-10 h-10 text-red-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-2">Service Momentarily Offline</h4>
                        <p className="text-red-300/60 text-xs font-bold leading-relaxed px-4">{error}</p>
                    </div>
                    <button 
                        onClick={handleGetRecommendations}
                        className="flex items-center space-x-2 px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-black text-[10px] uppercase tracking-widest border border-white/10 transition-all"
                    >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry Search</span>
                    </button>
                </div>
            ) : !recommendations && !loading ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-white/20 space-y-4">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center border border-white/5 mb-2">
                        <Sparkles className="w-8 h-8 opacity-20" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em]">Ready to recommend</p>
                </div>
            ) : loading ? (
                <div className="flex-1 flex flex-col justify-center space-y-5 px-4">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></div>
                        <span className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em]">Curating Selections...</span>
                    </div>
                    <div className="space-y-4">
                         <div className="h-3 bg-white/5 rounded-full w-3/4 animate-pulse"></div>
                         <div className="h-3 bg-white/5 rounded-full w-full animate-pulse delay-75"></div>
                         <div className="h-3 bg-white/5 rounded-full w-5/6 animate-pulse delay-100"></div>
                         <div className="h-3 bg-white/5 rounded-full w-2/3 animate-pulse delay-150"></div>
                    </div>
                </div>
            ) : (
                 <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-6 flex items-center">
                        <Sparkles className="w-3 h-3 mr-2" />
                        AI Picks
                    </h3>
                    <div 
                        className="prose prose-invert prose-sm max-w-none text-white/70 leading-relaxed font-medium"
                        dangerouslySetInnerHTML={{ __html: recommendations }} 
                    />
                 </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationSection;