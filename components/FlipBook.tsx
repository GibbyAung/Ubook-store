import React, { useState } from 'react';
import { Book } from '../types';
import { X, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

interface FlipBookProps {
  book: Book;
  onClose: () => void;
}

const FlipBook: React.FC<FlipBookProps> = ({ book, onClose }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalLeafs = 2; 

  const handleNext = () => { if (currentPage < totalLeafs) setCurrentPage(prev => prev + 1); };
  const handlePrev = () => { if (currentPage > 0) setCurrentPage(prev => prev - 1); };

  const getPageStyle = (index: number) => {
    const isFlipped = index < currentPage;
    const zIndex = isFlipped ? index : totalLeafs - index;
    return {
      zIndex,
      transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
    };
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl animate-in fade-in duration-500 overflow-hidden">
      <div className="relative w-full max-w-6xl h-full flex flex-col md:flex-row items-center justify-center perspective-[2000px] px-4">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-6 right-6 p-4 bg-white/5 hover:bg-red-500 rounded-full text-white z-[110] transition-all active:scale-90">
            <X className="w-8 h-8" />
        </button>

        {/* Navigation Buttons (Desktop) */}
        <button onClick={handlePrev} disabled={currentPage === 0} className="hidden md:flex absolute left-8 z-[110] p-6 rounded-full bg-white/5 hover:bg-white/10 text-white disabled:opacity-10 transition-all">
            <ChevronLeft className="w-10 h-10" />
        </button>
        <button onClick={handleNext} disabled={currentPage === totalLeafs} className="hidden md:flex absolute right-8 z-[110] p-6 rounded-full bg-white/5 hover:bg-white/10 text-white disabled:opacity-10 transition-all">
            <ChevronRight className="w-10 h-10" />
        </button>

        {/* Mobile Navigation (Bottom) */}
        <div className="md:hidden absolute bottom-12 flex space-x-12 z-[110]">
             <button onClick={handlePrev} disabled={currentPage === 0} className="p-6 rounded-2xl bg-white/10 text-white active:bg-[#FBC02D] active:text-black transition-all">
                <ChevronLeft className="w-8 h-8" />
            </button>
            <button onClick={handleNext} disabled={currentPage === totalLeafs} className="p-6 rounded-2xl bg-white/10 text-white active:bg-[#FBC02D] active:text-black transition-all">
                <ChevronRight className="w-8 h-8" />
            </button>
        </div>

        {/* Responsive Book Container */}
        <div className="relative w-full max-w-[400px] aspect-[3/4] md:max-w-[450px] transform-style-3d transition-transform duration-700">
            
            {/* Page 0: Cover */}
            <div className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out transform-style-3d origin-left" style={getPageStyle(0)}>
                <div className="absolute inset-0 backface-hidden rounded-r-2xl overflow-hidden shadow-[20px_0_50px_rgba(0,0,0,0.5)] bg-slate-900 border-l border-white/10">
                    <img src={book.coverUrl} alt="Cover" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
                    <div className="absolute bottom-10 left-8 right-8">
                        <h2 className="text-3xl font-black text-white mb-2 leading-tight uppercase tracking-tighter">{book.title}</h2>
                        <p className="text-base text-[#FBC02D] font-bold uppercase tracking-widest">{book.author}</p>
                    </div>
                </div>
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#fdfbf7] text-slate-800 rounded-l-2xl shadow-2xl p-10 flex flex-col items-center justify-center text-center">
                    <BookOpen className="w-12 h-12 text-[#1E3A8A] mb-6 opacity-20" />
                    <h3 className="font-serif text-2xl font-bold mb-4">Edition One</h3>
                    <div className="w-12 h-0.5 bg-slate-200 mb-8"></div>
                    <p className="font-serif italic text-slate-500">"Words are the maps of the soul's journey."</p>
                    <div className="mt-auto text-[9px] font-black uppercase text-slate-300 tracking-[0.3em]">&copy; 2024 {book.publisher}</div>
                </div>
            </div>

            {/* Page 1: Content */}
            <div className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out transform-style-3d origin-left" style={getPageStyle(1)}>
                <div className="absolute inset-0 backface-hidden bg-[#fdfbf7] text-slate-900 rounded-r-2xl shadow-xl p-10 flex flex-col justify-center">
                    <h2 className="font-serif text-3xl font-bold mb-6 text-center">{book.title}</h2>
                    <div className="w-8 h-8 mx-auto text-slate-300">❦</div>
                    <p className="mt-8 text-center text-slate-500 font-serif uppercase tracking-widest text-xs">Chapter Index</p>
                     <span className="absolute bottom-6 right-8 text-[10px] font-bold text-slate-300">PAGE 01</span>
                </div>
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#fdfbf7] text-slate-800 rounded-l-2xl shadow-2xl p-10 overflow-y-auto">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Introduction</h4>
                    <p className="font-serif leading-8 text-justify text-sm">
                        {book.description}
                        <br/><br/>
                        Welcome to the digital gateway of this masterpiece. Turn the page to begin the first chapter of your next adventure.
                    </p>
                    <span className="absolute bottom-6 left-8 text-[10px] font-bold text-slate-300">PAGE 02</span>
                </div>
            </div>

            {/* Page 2: Chapter Start */}
            <div className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out transform-style-3d origin-left" style={getPageStyle(2)}>
                <div className="absolute inset-0 backface-hidden bg-[#fdfbf7] text-slate-900 rounded-r-2xl shadow-xl p-10">
                    <h3 className="font-serif text-4xl font-bold mb-10 text-[#1E3A8A]">Chapter One</h3>
                    <p className="font-serif leading-8 text-justify text-sm first-letter:text-6xl first-letter:font-black first-letter:float-left first-letter:mr-4 first-letter:text-[#FBC02D]">
                        The sun was barely climbing over the golden pagodas of the horizon when the first word was spoken. It was a morning unlike any other in the history of the archives.
                        <br/><br/>
                        This is the beginning of {book.title}. Your journey starts here.
                    </p>
                    <span className="absolute bottom-6 right-8 text-[10px] font-bold text-slate-300">PAGE 03</span>
                </div>
                 <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-200 rounded-l-2xl shadow-2xl"></div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default FlipBook;