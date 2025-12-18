import React, { useState, useEffect } from 'react';
import { Book, BookFormat } from '../types';
import { ShoppingBag, Headphones, BookText, Share2, BookType, Star, Sparkles, ImageOff } from 'lucide-react';

interface BookCardProps {
  book: Book;
  coverImageUrl?: string;
  onAddToCart: (book: Book) => void;
  onViewDetails: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, coverImageUrl, onAddToCart, onViewDetails }) => {
  const [displayImage, setDisplayImage] = useState<string | null>(coverImageUrl || book.coverUrl || null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (coverImageUrl) {
      setDisplayImage(coverImageUrl);
      setHasError(false);
      return;
    }
    
    if (book.coverUrl && book.coverUrl.trim() !== '') {
       setDisplayImage(book.coverUrl);
       setHasError(false);
    } else {
       setHasError(true);
    }
  }, [book, coverImageUrl]);

  const getFormatIcon = () => {
    switch (book.format) {
      case BookFormat.AUDIO: return <Headphones className="w-3.5 h-3.5" />;
      case BookFormat.EBOOK: return <BookType className="w-3.5 h-3.5" />; 
      default: return <BookText className="w-3.5 h-3.5" />; 
    }
  };

  const getFormatStyles = () => {
    switch (book.format) {
      case BookFormat.AUDIO: return 'bg-red-500 text-white';
      case BookFormat.EBOOK: return 'bg-blue-600 text-white';
      default: return 'bg-emerald-600 text-white';
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareData = {
        title: book.title,
        text: `Check out "${book.title}" by ${book.author} at U Book Store!`,
        url: `${window.location.origin}?book=${book.id}`
    };
    if (navigator.share) {
        try { await navigator.share(shareData); } catch (err) { console.log(err); }
    } else {
        navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
    }
  };

  return (
    <div 
        className="group relative flex flex-col h-[460px] w-full bg-white dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer shadow-lg"
        onClick={() => onViewDetails(book)}
    >
        <div className="relative h-[310px] w-full overflow-hidden bg-slate-50 dark:bg-slate-900">
            {!hasError && displayImage ? (
                <img 
                    src={displayImage} 
                    alt={book.title} 
                    onError={() => setHasError(true)}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ease-out"
                />
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-300 dark:text-white/10 text-center">
                    <ImageOff className="w-12 h-12 mb-3 opacity-20" />
                    <p className="text-[10px] font-black uppercase tracking-widest leading-tight">{book.title}</p>
                </div>
            )}
            
            {/* Quick Actions overlay - More subtle on mobile, sharp on desktop */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <div className="w-full flex flex-col gap-2 translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onAddToCart(book); }}
                      className="w-full py-3 bg-[#FBC02D] text-black font-black uppercase text-[10px] tracking-[0.2em] rounded-xl shadow-xl hover:bg-yellow-400"
                    >
                        Add to Cart
                    </button>
                    <button 
                      onClick={handleShare}
                      className="w-full py-3 bg-white/20 backdrop-blur-md text-white font-black uppercase text-[10px] tracking-[0.2em] rounded-xl border border-white/20"
                    >
                        Share
                    </button>
                </div>
            </div>

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                {book.isPreOrder && (
                     <div className="flex items-center px-2.5 py-1 rounded-lg bg-amber-500 text-white text-[8px] font-black shadow-lg uppercase tracking-widest border border-amber-400">
                        <Sparkles className="w-2 h-2 mr-1" /> Pre-Order
                    </div>
                )}
                {book.discount && (
                    <div className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[8px] font-black shadow-lg uppercase tracking-widest">
                        -{book.discount}% OFF
                    </div>
                )}
            </div>

            <div className={`absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center shadow-xl border border-white/20 transition-transform md:group-hover:rotate-12 ${getFormatStyles()}`} title={book.format}>
                {getFormatIcon()}
            </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5 relative">
            <div className="h-[44px] mb-2">
                <h3 className="font-black text-slate-800 dark:text-white text-[13px] leading-tight line-clamp-2 uppercase tracking-tight group-hover:text-[#1E3A8A] dark:group-hover:text-[#FBC02D] transition-colors">
                    {book.title}
                </h3>
            </div>
            
            <p className="text-[10px] font-bold text-slate-400 dark:text-white/30 line-clamp-1 mb-4 uppercase tracking-widest">{book.author}</p>
            
            <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50 dark:border-white/5">
                <div className="flex flex-col">
                    <span className="text-base font-black text-[#E53935] dark:text-white tracking-tighter">{(book.price || 0).toLocaleString()} Ks</span>
                    {book.oldPrice && (
                        <span className="text-[9px] text-slate-300 line-through font-bold tracking-widest mt-0.5">{book.oldPrice.toLocaleString()}</span>
                    )}
                </div>

                <div className="flex items-center gap-1.5 bg-[#FBC02D]/10 dark:bg-white/5 px-2.5 py-1.5 rounded-xl">
                    <Star className="w-3 h-3 text-[#FBC02D] fill-current" />
                    <span className="text-[11px] font-black text-slate-700 dark:text-white/80">{book.rating || '4.5'}</span>
                </div>
            </div>

            {/* Mobile-only visible add button */}
            <button 
                onClick={(e) => { e.stopPropagation(); onAddToCart(book); }}
                className="md:hidden absolute -top-6 right-4 w-12 h-12 bg-[#FBC02D] rounded-2xl flex items-center justify-center text-black shadow-2xl active:scale-90 transition-transform"
            >
                <ShoppingBag className="w-5 h-5" />
            </button>
        </div>
    </div>
  );
};

export default BookCard;