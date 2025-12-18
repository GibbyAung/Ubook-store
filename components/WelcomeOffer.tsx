import React, { useState, useEffect } from 'react';
import { Timer, X, Sparkles, Copy, Check, ShoppingBag } from 'lucide-react';

const OFFER_DURATION_MINUTES = 15;
export const WELCOME_COUPON = 'UWELCOME15';

const WelcomeOffer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const offerExpiry = localStorage.getItem('ubook_offer_expiry');
    const hasClosedOffer = localStorage.getItem('ubook_offer_closed');

    if (hasClosedOffer) return;

    let expiryTime: number;

    if (!offerExpiry) {
      expiryTime = Date.now() + OFFER_DURATION_MINUTES * 60 * 1000;
      localStorage.setItem('ubook_offer_expiry', expiryTime.toString());
    } else {
      expiryTime = parseInt(offerExpiry);
    }

    const calculateTimeLeft = () => {
      const difference = expiryTime - Date.now();
      if (difference <= 0) {
        setIsVisible(false);
        return 0;
      }
      return Math.floor(difference / 1000);
    };

    const initialTime = calculateTimeLeft();
    if (initialTime > 0) {
      setTimeLeft(initialTime);
      // Delay visibility for better UX pop-up feel
      const timeout = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timeout);
    }

    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      if (remaining <= 0) {
        clearInterval(timer);
      }
      setTimeLeft(remaining);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const closeOffer = () => {
    setIsVisible(false);
    localStorage.setItem('ubook_offer_closed', 'true');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(WELCOME_COUPON);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isVisible || timeLeft === null) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-500">
      <div className="relative w-full max-w-md bg-white dark:bg-[#0f172a] rounded-[2.5rem] shadow-2xl overflow-hidden border border-yellow-500/20 animate-in zoom-in-95 duration-500">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FBC02D]/20 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#E53935]/10 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <button 
          onClick={closeOffer}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8 md:p-10 flex flex-col items-center text-center relative z-10">
          <div className="w-20 h-20 bg-yellow-100 dark:bg-yellow-500/20 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <Sparkles className="w-10 h-10 text-[#FBC02D]" />
          </div>

          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 leading-tight">Welcome Offer!</h2>
          <p className="text-slate-500 dark:text-white/60 font-medium mb-8">
            Get <span className="text-[#E53935] font-black">15% OFF</span> your first order. <br/>Limited time remaining:
          </p>

          <div className="flex items-center space-x-2 bg-black/5 dark:bg-white/5 px-6 py-3 rounded-2xl mb-8 border border-slate-100 dark:border-white/10">
            <Timer className="w-5 h-5 text-[#E53935]" />
            <span className="text-2xl font-mono font-black text-slate-800 dark:text-white">{formatTime(timeLeft)}</span>
          </div>

          <div className="w-full bg-slate-50 dark:bg-black/20 p-6 rounded-3xl border border-dashed border-slate-300 dark:border-white/20 mb-8">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Copy Coupon Code</p>
            <div className="flex items-center justify-between bg-white dark:bg-[#0f172a] rounded-xl p-4 shadow-sm border border-slate-200 dark:border-white/10">
              <span className="text-xl font-black tracking-tighter text-[#1E3A8A] dark:text-white">{WELCOME_COUPON}</span>
              <button 
                onClick={handleCopy}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold text-xs transition-all ${copied ? 'bg-green-500 text-white' : 'bg-[#FBC02D] text-black hover:bg-yellow-400'}`}
              >
                {copied ? <><Check className="w-4 h-4"/> <span>Copied</span></> : <><Copy className="w-4 h-4"/> <span>Copy</span></>}
              </button>
            </div>
          </div>

          <button 
            onClick={closeOffer}
            className="w-full py-4 bg-[#1E3A8A] text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl hover:bg-blue-800 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Start Shopping Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeOffer;