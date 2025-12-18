import React, { useState } from 'react';
import { Book, BookFormat } from '../types';
import { ArrowLeft, ShoppingBag, Star, BookOpen, Headphones, Share2, Heart, Tag, BookText, ZoomIn, X, Facebook, Twitter, Link, Check, Info, Award, MessageSquare, Send, Calendar, Linkedin, MessageCircle, Sparkles } from 'lucide-react';
import { BOOKS } from '../constants';
import BookCard from './BookCard';

interface ProductDetailsProps {
  book: Book;
  onBack: () => void;
  onAddToCart: (book: Book) => void;
  onViewDetails: (book: Book) => void;
  onFilterByAuthor: (author: string) => void;
}

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  content: string;
  avatarColor: string;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ book, onBack, onAddToCart, onViewDetails, onFilterByAuthor }) => {
  const [showSample, setShowSample] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedImage, setSelectedImage] = useState(book.coverUrl);
  
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'AUTHOR'>('DETAILS');
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  // Review State
  const [reviews, setReviews] = useState<Review[]>([
    { id: 1, author: 'Kyaw Zin', rating: 5, date: 'Oct 15, 2024', content: 'Absolutely loved this book! The character development was top-notch.', avatarColor: 'bg-blue-500' },
    { id: 2, author: 'Sarah Smith', rating: 4, date: 'Oct 10, 2024', content: 'Great read, though the middle section was a bit slow. The ending made up for it.', avatarColor: 'bg-green-500' },
    { id: 3, author: 'Min Htet', rating: 5, date: 'Sep 28, 2024', content: 'A masterpiece. Highly recommend to everyone.', avatarColor: 'bg-purple-500' },
  ]);
  const [newReviewRating, setNewReviewRating] = useState(0);
  const [newReviewText, setNewReviewText] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const relatedBooks = BOOKS.filter(b => b.category === book.category && b.id !== book.id).slice(0, 10);

  const galleryImages = [
    book.coverUrl,
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600',
  ];

  const samplePages = [
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800',
  ];

  const getFormatBadge = () => {
    let colorClass = '';
    let Icon = BookText;

    switch (book.format) {
      case BookFormat.AUDIO: 
        colorClass = 'bg-red-500 shadow-red-500/30';
        Icon = Headphones;
        break;
      case BookFormat.EBOOK: 
        colorClass = 'bg-blue-600 shadow-blue-500/30';
        Icon = BookOpen;
        break;
      default: 
        colorClass = 'bg-emerald-600 shadow-green-500/30';
        Icon = BookText;
        break;
    }

    return (
        <div className={`flex items-center space-x-2 px-4 py-1.5 rounded-full text-white font-bold text-sm shadow-lg ${colorClass}`}>
            <Icon className="w-4 h-4" />
            <span className="whitespace-nowrap">{book.format}</span>
        </div>
    );
  };

  const handleSocialShare = (platform: string) => {
    const url = window.location.href;
    const text = `Check out "${book.title}" on U Book Store!`;
    
    let shareUrl = '';
    switch(platform) {
        case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`; break;
        case 'twitter': shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`; break;
        case 'linkedin': shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`; break;
        case 'whatsapp': shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`; break;
        case 'copy':
             navigator.clipboard.writeText(url);
             setCopied(true);
             setTimeout(() => setCopied(false), 2000);
             return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
        setShowShareMenu(false);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReviewRating === 0 || !newReviewText.trim()) return;
    setIsSubmittingReview(true);
    setTimeout(() => {
        const newReview: Review = {
            id: Date.now(),
            author: reviewerName || 'Guest User',
            rating: newReviewRating,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            content: newReviewText,
            avatarColor: 'bg-pink-500'
        };
        setReviews([newReview, ...reviews]);
        setNewReviewRating(0);
        setNewReviewText('');
        setReviewerName('');
        setIsSubmittingReview(false);
    }, 800);
  };

  const DetailRow = ({ label, value }: { label: string, value?: string | number }) => {
      if (!value) return null;
      return (
        <li className="flex items-start py-3 border-b border-slate-100 dark:border-white/5 last:border-0 hover:bg-white/40 dark:hover:bg-white/5 px-2 rounded-lg transition-colors">
             <span className="font-bold text-slate-700 dark:text-white/80 w-1/3 sm:w-1/4 flex items-center shrink-0 text-xs sm:text-sm">
                {label}
             </span>
             <span className="text-slate-600 dark:text-white/60 flex-1 font-medium text-xs sm:text-sm">{value}</span>
        </li>
      );
  };

  return (
    <>
      <div className="animate-in fade-in slide-in-from-right-8 duration-500 relative z-10">
        <button 
          onClick={onBack} 
          className="flex items-center text-slate-600 dark:text-white/60 hover:text-black dark:hover:text-white mb-6 group transition-colors active:scale-95"
        >
          <div className="p-2 rounded-full bg-white/50 dark:bg-white/5 group-hover:bg-[#FBC02D] dark:group-hover:bg-[#FBC02D] mr-2 transition-colors border border-yellow-900/5 dark:border-white/5 shadow-sm">
            <ArrowLeft className="w-5 h-5 group-hover:text-black" />
          </div>
          <span className="font-bold text-xs uppercase tracking-wider">Back to Browsing</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Image & Gallery */}
            <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="glass-card p-3 sm:p-4 rounded-[2rem] border border-yellow-900/10 dark:border-white/10 shadow-2xl">
                    <div 
                        className="aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl relative group cursor-zoom-in border border-yellow-900/10 dark:border-white/5 bg-slate-100 dark:bg-slate-800"
                        onClick={() => setIsZoomed(true)}
                    >
                    <img 
                        src={selectedImage} 
                        alt={book.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => { e.currentTarget.src = 'https://placehold.co/300x450/1e293b/FFF?text=No+Cover'; }}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <ZoomIn className="w-10 h-10 text-white drop-shadow-md" />
                    </div>
                    </div>

                    <div className="flex gap-2 sm:gap-3 overflow-x-auto py-4 scrollbar-hide justify-start sm:justify-center px-1">
                        {galleryImages.map((img, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setSelectedImage(img)}
                                className={`relative w-14 h-18 sm:w-16 sm:h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all active:scale-95 ${selectedImage === img ? 'border-[#FBC02D] shadow-lg scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                            >
                                <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                    
                    <button 
                        onClick={() => setShowSample(true)}
                        className="w-full py-4 rounded-2xl border-2 border-yellow-600/30 text-yellow-800 dark:text-[#FBC02D] hover:bg-[#FBC02D] hover:border-[#FBC02D] hover:text-black font-black transition-all flex items-center justify-center space-x-2 group shadow-lg uppercase text-xs sm:text-sm tracking-widest active:scale-95"
                    >
                        <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        <span>Read Sample</span>
                    </button>
                </div>
            </div>

            {/* Right Column: Details & Buy Box */}
            <div className="lg:col-span-8 flex flex-col gap-6">
                
                <div className="glass-card p-6 sm:p-8 md:p-10 rounded-[2rem] border border-yellow-900/10 dark:border-white/10 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#2E7D32]/10 dark:bg-green-500/10 rounded-full filter blur-[80px] pointer-events-none"></div>

                    <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="flex flex-wrap gap-2">
                             <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-bold text-black/60 dark:text-white/80 bg-white/60 dark:bg-white/10 px-3 sm:px-4 py-1.5 rounded-full border border-yellow-900/10 dark:border-white/10 shadow-sm uppercase tracking-wider">
                                <Tag className="w-3 h-3 text-emerald-600" />
                                <span>{book.category}</span>
                            </div>
                            {book.isPreOrder && (
                                <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-bold text-white bg-red-600 px-3 sm:px-4 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                                    <Calendar className="w-3 h-3" />
                                    <span>Pre-order</span>
                                </div>
                            )}
                        </div>
                        <div className="flex space-x-2 sm:space-x-3">
                             <button className="p-2 sm:p-2.5 rounded-full bg-white/60 dark:bg-white/5 hover:bg-red-500 hover:text-white dark:hover:bg-red-500 text-slate-600 dark:text-white transition-all shadow-sm border border-yellow-900/5 active:scale-90">
                                <Heart className="w-5 h-5" />
                            </button>
                            <button 
                                onClick={() => setShowShareMenu(!showShareMenu)} 
                                className={`p-2 sm:p-2.5 rounded-full transition-all relative border border-yellow-900/5 shadow-sm active:scale-90 ${showShareMenu ? 'bg-[#FBC02D] text-black' : 'bg-white/60 dark:bg-white/5 text-slate-600 dark:text-white hover:bg-[#FBC02D] hover:text-black'}`}
                            >
                                <Share2 className="w-5 h-5" />
                                {showShareMenu && (
                                    <div className="absolute right-0 top-full mt-2 w-48 sm:w-56 glass-card bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-2xl z-[80] flex flex-col gap-1 text-black dark:text-white animate-in fade-in zoom-in-95 duration-200 border border-yellow-900/10 dark:border-white/10">
                                        <button onClick={() => handleSocialShare('copy')} className="flex items-center px-4 py-3 hover:bg-yellow-50 dark:hover:bg-white/10 rounded-xl text-xs sm:text-sm font-bold transition-colors">
                                            {copied ? <Check className="w-4 h-4 mr-3 text-green-500"/> : <Link className="w-4 h-4 mr-3 text-slate-400"/>} 
                                            {copied ? 'Copied!' : 'Copy Link'}
                                        </button>
                                        <div className="h-px bg-slate-100 dark:bg-white/10 my-1"></div>
                                        <button onClick={() => handleSocialShare('facebook')} className="flex items-center px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl text-xs sm:text-sm font-bold transition-colors text-blue-600"><Facebook className="w-4 h-4 mr-3"/> Facebook</button>
                                        <button onClick={() => handleSocialShare('whatsapp')} className="flex items-center px-4 py-3 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-xl text-xs sm:text-sm font-bold transition-colors text-green-500"><MessageCircle className="w-4 h-4 mr-3"/> WhatsApp</button>
                                    </div>
                                )}
                            </button>
                        </div>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1E3A8A] dark:text-white mb-3 leading-tight tracking-tight">{book.title}</h1>
                    <div className="text-base sm:text-xl text-slate-600 dark:text-white/60 mb-8 flex items-center flex-wrap gap-2 sm:gap-3">
                        <span className="font-medium">by</span>
                        <button 
                            onClick={(e) => { e.preventDefault(); onFilterByAuthor(book.author); }}
                            className="text-red-600 dark:text-red-500 hover:underline font-black focus:outline-none"
                        >
                            {book.author}
                        </button>
                        <span className="text-[10px] bg-yellow-100 dark:bg-white/10 px-3 py-1 rounded-full text-yellow-800 dark:text-white/60 font-bold uppercase tracking-widest">Author</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-8 mb-8 sm:mb-10 border-b border-yellow-900/10 dark:border-white/10 pb-8 sm:pb-10">
                        <div className="flex items-center space-x-3">
                            <div className="flex text-[#FBC02D]">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-5 h-5 sm:w-6 sm:h-6 ${i < Math.floor(book.rating) ? 'fill-current' : 'text-slate-200 dark:text-white/10'}`} />
                                ))}
                            </div>
                            <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{book.rating}</span>
                        </div>
                        <div className="hidden sm:block w-px h-10 bg-yellow-900/10 dark:bg-white/10"></div>
                        {getFormatBadge()}
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <div className="flex flex-col items-center sm:items-start shrink-0 w-full sm:w-auto">
                             <div className="text-3xl sm:text-4xl font-black text-red-600 dark:text-white flex items-baseline gap-3 tracking-tighter">
                                {book.price.toLocaleString()} Ks
                                {book.oldPrice && <span className="text-lg sm:text-xl text-slate-400 line-through font-medium tracking-normal">{book.oldPrice.toLocaleString()} Ks</span>}
                            </div>
                            
                            {book.isPreOrder ? (
                                <p className="text-xs sm:text-sm text-blue-600 font-bold flex items-center mt-2 uppercase tracking-wide">
                                    <Calendar className="w-4 h-4 mr-1.5" />
                                    Expected: {book.releaseDate}
                                </p>
                            ) : (
                                <p className="text-xs sm:text-sm text-emerald-600 font-bold flex items-center mt-2 uppercase tracking-wide">
                                    <Check className="w-4 h-4 mr-1.5" />
                                    {book.format === BookFormat.PRINT ? 'Ready to Ship' : 'Instant Unlock'}
                                </p>
                            )}
                        </div>
                        <button 
                            onClick={() => onAddToCart(book)}
                            className={`flex-1 w-full py-4 sm:py-5 rounded-[1.5rem] font-black text-black shadow-2xl transition-all flex items-center justify-center space-x-3 uppercase tracking-widest text-xs sm:text-sm hover:scale-[1.03] active:scale-95 ${book.isPreOrder ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/20' : 'bg-[#FBC02D] hover:bg-yellow-400 shadow-yellow-500/20'}`}
                        >
                            {book.isPreOrder ? <Calendar className="w-5 h-5 sm:w-6 sm:h-6" /> : <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />}
                            <span>{book.isPreOrder ? 'Pre-order Now' : 'Add to Cart'}</span>
                        </button>
                    </div>
                </div>

                <div className="glass-card p-0 rounded-[2rem] border border-yellow-900/10 dark:border-white/10 overflow-hidden min-h-[300px] sm:min-h-[400px] shadow-xl">
                    <div className="flex border-b border-yellow-900/10 dark:border-white/10 bg-white/40 dark:bg-black/20">
                        <button onClick={() => setActiveTab('DETAILS')} className={`flex-1 py-4 sm:py-5 text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === 'DETAILS' ? 'text-red-600' : 'text-slate-400 hover:text-slate-600'}`}>
                            Specifications
                            {activeTab === 'DETAILS' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600"></div>}
                        </button>
                        <div className="w-px bg-yellow-900/10 dark:bg-white/10 my-3 sm:my-4"></div>
                        <button onClick={() => setActiveTab('AUTHOR')} className={`flex-1 py-4 sm:py-5 text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === 'AUTHOR' ? 'text-red-600' : 'text-slate-400 hover:text-slate-600'}`}>
                            About Author
                            {activeTab === 'AUTHOR' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600"></div>}
                        </button>
                    </div>

                    <div className="p-6 sm:p-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {activeTab === 'DETAILS' && (
                            <div className="space-y-4">
                                <h3 className="text-lg sm:text-xl font-black mb-4 sm:mb-6 text-[#1E3A8A] dark:text-white flex items-center uppercase tracking-tight">
                                    <Info className="w-5 h-5 sm:w-6 sm:h-6 mr-3 text-emerald-600" />
                                    Technical Specs
                                </h3>
                                <ul className="space-y-1">
                                    <DetailRow label="Publisher" value={`${book.publisher} (${book.publicationDate})`} />
                                    <DetailRow label="Language" value={book.language} />
                                    <DetailRow label="Pages" value={`${book.totalPages} pages`} />
                                    <DetailRow label="Format" value={book.format} />
                                    <DetailRow label="Reading Age" value={book.readingAge} />
                                    <DetailRow label="ISBN-13" value={book.isbn13} />
                                    <DetailRow label="Weight" value={book.weight} />
                                    <DetailRow label="Ranking" value={book.isBestSeller ? "#1 Best Seller" : "Top 100"} />
                                </ul>
                            </div>
                        )}

                        {activeTab === 'AUTHOR' && (
                             <div className="flex flex-col md:flex-row gap-6 sm:gap-10 items-center md:items-start">
                                 <div className="flex-shrink-0">
                                     <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-slate-200 dark:bg-white/10 overflow-hidden border-4 border-white dark:border-white/10 shadow-2xl">
                                         <img src={`https://ui-avatars.com/api/?name=${book.author}&background=random`} alt={book.author} className="w-full h-full object-cover" />
                                     </div>
                                 </div>
                                 <div className="flex-1 text-center md:text-left">
                                     <h3 className="text-2xl sm:text-3xl font-black text-[#1E3A8A] dark:text-white mb-2 sm:mb-3 flex items-center justify-center md:justify-start gap-3">
                                        {book.author}
                                        <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#FBC02D]" />
                                     </h3>
                                     <p className="text-red-600 font-black uppercase tracking-widest text-[10px] sm:text-xs mb-4 sm:mb-6">Celebrated Global Author</p>
                                     <p className="text-sm sm:text-lg text-slate-600 dark:text-white/60 leading-relaxed mb-6 sm:mb-8 font-medium italic">
                                         "{book.author} has a unique way of capturing the human spirit within the pages of a book."
                                     </p>
                                     <button onClick={() => onFilterByAuthor(book.author)} className="px-6 py-2 sm:px-8 sm:py-3 rounded-2xl border-2 border-slate-200 dark:border-white/20 font-black uppercase tracking-widest text-[10px] hover:bg-[#FBC02D] hover:border-[#FBC02D] hover:text-black transition-all active:scale-95">
                                         More by {book.author}
                                     </button>
                                 </div>
                             </div>
                        )}
                    </div>
                </div>

                <div className="glass-card p-6 sm:p-8 md:p-10 rounded-[2rem] border border-yellow-900/10 dark:border-white/10 shadow-xl">
                    <h3 className="text-xl sm:text-2xl font-black mb-4 sm:mb-6 text-[#1E3A8A] dark:text-white uppercase tracking-tight">Synopsis</h3>
                    <div className="prose prose-slate dark:prose-invert max-w-none">
                        <p className="text-sm sm:text-lg text-slate-700 dark:text-white/80 leading-relaxed sm:leading-loose font-medium">
                            {book.description}
                        </p>
                    </div>
                </div>

                <div className="glass-card rounded-[2rem] overflow-hidden border border-yellow-900/10 dark:border-white/10 shadow-xl">
                    <div className="p-6 sm:p-8 border-b border-yellow-900/10 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 bg-white/40 dark:bg-white/5">
                        <h3 className="text-xl sm:text-2xl font-black text-[#1E3A8A] dark:text-white uppercase tracking-tight flex items-center">
                            <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 mr-3 text-red-600" />
                            Reader Reviews
                        </h3>
                        <div className="flex items-center space-x-3 bg-white/60 dark:bg-black/20 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl shadow-inner">
                            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#FBC02D] fill-current" />
                            <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{(reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)}</span>
                            <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">{reviews.length} total</span>
                        </div>
                    </div>

                    <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-black/20 border-b border-yellow-900/5">
                        <form onSubmit={handleSubmitReview} className="space-y-4 sm:space-y-6">
                             <div className="flex flex-col md:flex-row gap-4">
                                <input type="text" placeholder="Display Name" value={reviewerName} onChange={(e) => setReviewerName(e.target.value)} className="flex-1 bg-white dark:bg-white/5 border border-yellow-900/10 dark:border-white/10 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-sm font-bold focus:border-[#FBC02D] outline-none transition-all dark:text-white" />
                                <div className="flex items-center space-x-3 bg-white dark:bg-white/5 border border-yellow-900/10 dark:border-white/10 rounded-2xl px-4 sm:px-6 py-3 sm:py-4">
                                    <span className="text-[10px] sm:text-xs font-black uppercase text-slate-400 tracking-widest mr-2">Rating:</span>
                                    <div className="flex space-x-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button key={star} type="button" onClick={() => setNewReviewRating(star)} className={`focus:outline-none transition-transform active:scale-90 ${newReviewRating >= star ? 'text-[#FBC02D]' : 'text-slate-200'}`}>
                                                <Star className={`w-5 h-5 sm:w-6 sm:h-6 ${newReviewRating >= star ? 'fill-current' : ''}`} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                             </div>
                             <div className="relative">
                                 <textarea value={newReviewText} onChange={(e) => setNewReviewText(e.target.value)} placeholder="What did you think of this journey?" rows={3} className="w-full bg-white dark:bg-white/5 border border-yellow-900/10 dark:border-white/10 rounded-[1.5rem] px-4 sm:px-6 py-4 sm:py-5 text-sm font-medium focus:border-[#FBC02D] outline-none transition-all resize-none dark:text-white" />
                                 <button type="submit" disabled={!newReviewText.trim() || newReviewRating === 0 || isSubmittingReview} className="absolute bottom-4 right-4 p-2.5 sm:p-3 bg-[#FBC02D] rounded-2xl text-black hover:bg-yellow-400 transition-all shadow-xl disabled:opacity-30 active:scale-90">
                                    {isSubmittingReview ? <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <Send className="w-5 h-5" />}
                                 </button>
                             </div>
                        </form>
                    </div>

                    <div className="p-6 sm:p-8 space-y-6 sm:space-y-8 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide">
                        {reviews.map((review) => (
                            <div key={review.id} className="flex gap-4 sm:gap-6 animate-in fade-in slide-in-from-bottom-2">
                                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl ${review.avatarColor} flex items-center justify-center text-white font-black text-base sm:text-lg shrink-0 shadow-lg`}>
                                    {review.author.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <h5 className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-xs sm:text-sm truncate">{review.author}</h5>
                                        <span className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">{review.date}</span>
                                    </div>
                                    <div className="flex mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${i < review.rating ? 'text-[#FBC02D] fill-current' : 'text-slate-200 dark:text-white/10'}`} />
                                        ))}
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 leading-relaxed font-medium">
                                        {review.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {relatedBooks.length > 0 && (
                     <div className="mt-8 sm:mt-12">
                         <h3 className="text-2xl sm:text-3xl font-black text-[#1E3A8A] dark:text-white mb-6 sm:mb-8 flex items-center uppercase tracking-tighter">
                            <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 mr-3 text-[#FBC02D]" />
                            Recommended
                         </h3>
                         <div className="flex overflow-x-auto gap-4 sm:gap-8 pb-10 -mx-4 px-4 scrollbar-hide snap-x">
                             {relatedBooks.map(related => (
                                 <div key={related.id} className="min-w-[200px] sm:min-w-[240px] w-[200px] sm:w-[240px] snap-center">
                                     <BookCard
                                         book={related}
                                         onAddToCart={onAddToCart}
                                         onViewDetails={(b) => {
                                             window.scrollTo({ top: 0, behavior: 'smooth' });
                                             onViewDetails(b);
                                         }}
                                     />
                                 </div>
                             ))}
                         </div>
                     </div>
                )}
            </div>
        </div>
      </div>

      {isZoomed && (
          <div className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300" onClick={() => setIsZoomed(false)}>
              <button className="absolute top-6 right-6 sm:top-8 sm:right-8 p-3 bg-white/10 rounded-full hover:bg-red-500 text-white transition-all active:scale-90">
                  <X className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>
              <img src={selectedImage} alt="Zoomed" className="max-w-full max-h-full object-contain rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()} />
          </div>
      )}

      {showSample && (
        <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-xl flex flex-col animate-in fade-in duration-300">
            <div className="p-4 sm:p-6 flex justify-between items-center bg-black/50 border-b border-white/10">
                <div className="flex flex-col min-w-0">
                    <h3 className="text-white font-black uppercase tracking-widest text-xs sm:text-sm">Sample View</h3>
                    <p className="text-white/50 text-[10px] sm:text-xs font-bold truncate">{book.title} — Preview</p>
                </div>
                <button 
                  onClick={() => setShowSample(false)}
                  className="p-2 sm:p-3 bg-white/10 hover:bg-red-500 rounded-full text-white transition-all active:scale-90 flex-shrink-0"
                >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-10 space-y-8 sm:space-y-10 scroll-smooth">
                {samplePages.map((page, idx) => (
                    <div key={idx} className="max-w-3xl mx-auto bg-white rounded-lg shadow-2xl overflow-hidden relative group">
                        <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Page {idx + 1}</div>
                        <img src={page} alt={`Sample ${idx + 1}`} className="w-full h-auto" />
                    </div>
                ))}
                <div className="max-w-md mx-auto text-center py-12 sm:py-20 px-6 bg-white/5 rounded-[2rem] border-2 border-dashed border-white/10 mb-10">
                    <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-[#FBC02D] mx-auto mb-6" />
                    <h4 className="text-white text-xl sm:text-2xl font-black mb-4 tracking-tight">Enjoyed the sample?</h4>
                    <p className="text-white/60 mb-8 text-sm sm:text-base font-medium">Continue your journey with the full version of this masterpiece.</p>
                    <button 
                        onClick={() => { setShowSample(false); onAddToCart(book); }}
                        className="w-full sm:w-auto px-10 py-4 bg-[#FBC02D] text-black rounded-2xl font-black uppercase tracking-widest text-xs sm:text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all"
                    >
                        Unlock Full Book
                    </button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;