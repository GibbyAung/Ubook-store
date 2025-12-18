import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Background from './Background';
import BookCard from './BookCard';
import BookCardSkeleton from './BookCardSkeleton';
import Checkout from './Checkout';
import ELibrary from './ELibrary';
import ProductDetails from './ProductDetails';
import Account from './Account';
import Blog from './Blog';
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';
import WelcomeOffer from './WelcomeOffer';
import { BOOKS } from '../constants';
import { Book, CartItem, ViewState, BookFormat, User, Order, PaymentMethod, Subscription, ShippingInfo, Language } from '../types';
import { ChevronLeft, ChevronRight, Filter, ShoppingBag, ChevronDown, Check, TrendingUp, Sparkles, Tag, ArrowUpDown, CalendarClock, X, Info, Facebook, Instagram, Youtube, ArrowUpNarrowWide, ArrowDownWideNarrow, Percent, Star, History, SearchX, RotateCcw } from 'lucide-react';

interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}

const ToastContainer: React.FC<{ toasts: Toast[], removeToast: (id: number) => void }> = ({ toasts, removeToast }) => {
    return (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-[90%] sm:max-w-sm px-4 pointer-events-none">
            {toasts.map((toast) => (
                <div key={toast.id} className={`pointer-events-auto animate-fade-in-up flex items-center justify-between p-4 rounded-2xl shadow-2xl border backdrop-blur-md ${toast.type === 'success' ? 'bg-emerald-500/90 text-white border-emerald-400/50' : toast.type === 'error' ? 'bg-red-500/90 text-white border-red-400/50' : 'bg-slate-800/90 text-white border-slate-600/50'}`}>
                    <div className="flex items-center space-x-3">
                        {toast.type === 'success' && <Check className="w-5 h-5" />}
                        {toast.type === 'error' && <X className="w-5 h-5" />}
                        {toast.type === 'info' && <Info className="w-5 h-5" />}
                        <span className="font-medium text-sm">{toast.message}</span>
                    </div>
                    <button onClick={() => removeToast(toast.id)} className="ml-4 opacity-70 hover:opacity-100"><X className="w-4 h-4" /></button>
                </div>
            ))}
        </div>
    );
};

const MultiSelectDropdown = ({ label, selected, options, onChange }: { label: string, selected: string[], options: string[], onChange: (val: string[]) => void }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setIsOpen(false); };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    const handleSelect = (option: string) => {
        let newSelected = [...selected];
        if (option === 'All') { newSelected = ['All']; } else {
            if (newSelected.includes('All')) newSelected = [];
            if (newSelected.includes(option)) { newSelected = newSelected.filter(item => item !== option); } else { newSelected.push(option); }
            if (newSelected.length === 0) newSelected = ['All'];
        }
        onChange(newSelected);
    };
    const displayValue = selected.includes('All') ? 'All' : selected.length === 1 ? selected[0] : `${selected.length} Selected`;
    return (
        <div className="relative" ref={ref}>
            {label && <label className="text-[9px] font-black text-slate-400 uppercase mb-2 block text-left ml-1 tracking-widest">{label}</label>}
            <button onClick={() => setIsOpen(!isOpen)} className={`w-full flex items-center justify-between bg-white/40 dark:bg-white/5 border rounded-2xl px-4 py-3 text-black dark:text-white transition-all shadow-sm ${isOpen ? 'border-[#FBC02D] ring-4 ring-[#FBC02D]/10' : 'border-slate-100 dark:border-white/10 hover:border-[#FBC02D]'}`}>
                <span className="truncate mr-2 text-xs font-bold">{displayValue}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute z-50 top-full mt-2 w-full min-w-[200px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-2xl shadow-2xl max-h-64 overflow-y-auto animate-in fade-in zoom-in-95 duration-300 p-1.5">
                    {options.map(opt => {
                        const isSelected = selected.includes(opt);
                        return (
                            <button key={opt} onClick={() => handleSelect(opt)} className={`w-full text-left px-3 py-2.5 text-xs rounded-xl transition-all flex items-center justify-between mb-0.5 last:mb-0 ${isSelected ? 'bg-[#FBC02D]/10 text-yellow-700 dark:text-[#FBC02D] font-black' : 'text-slate-700 dark:text-white/70 hover:bg-slate-50 dark:hover:bg-white/5'}`}>
                                <span className="truncate">{opt}</span>
                                {isSelected && <Check className="w-3.5 h-3.5" />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

interface SortOption {
    label: string;
    icon: React.ElementType;
}

const SortDropdown = ({ label, value, options, onChange }: { label: string, value: string, options: SortOption[], onChange: (val: string) => void }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setIsOpen(false); };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find(o => o.label === value) || options[0];
    const SelectedIcon = selectedOption.icon;

    return (
        <div className="relative w-full" ref={ref}>
            {label && <label className="text-[9px] font-black text-slate-400 uppercase mb-2 block text-left ml-1 tracking-widest">{label}</label>}
            <button 
                onClick={() => setIsOpen(!isOpen)} 
                className={`w-full flex items-center bg-white/40 dark:bg-white/5 border rounded-2xl px-4 py-3 text-black dark:text-white transition-all shadow-sm ${isOpen ? 'border-[#FBC02D] ring-4 ring-[#FBC02D]/10' : 'border-slate-100 dark:border-white/10 hover:border-[#FBC02D]'}`}
            >
                <SelectedIcon className="w-3.5 h-3.5 mr-3 text-[#FBC02D]" />
                <span className="truncate flex-1 text-left text-xs font-bold">{value}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute z-50 top-full mt-2 w-full min-w-[220px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-2xl shadow-2xl max-h-80 overflow-y-auto animate-in fade-in zoom-in-95 duration-300 p-1.5 right-0">
                    {options.map(opt => {
                        const Icon = opt.icon;
                        const isSelected = value === opt.label;
                        return (
                            <button 
                                key={opt.label} 
                                onClick={() => { onChange(opt.label); setIsOpen(false); }} 
                                className={`w-full text-left px-3 py-3 text-xs rounded-xl transition-all flex items-center space-x-3 mb-0.5 last:mb-0 ${isSelected ? 'bg-[#FBC02D]/10 text-yellow-700 dark:text-[#FBC02D] font-black' : 'text-slate-700 dark:text-white/70 hover:bg-slate-50 dark:hover:bg-white/5'}`}
                            >
                                <Icon className={`w-4 h-4 ${isSelected ? 'text-yellow-600 dark:text-[#FBC02D]' : 'text-slate-400'}`} />
                                <span className="flex-1 truncate">{opt.label}</span>
                                {isSelected && <Check className="w-4 h-4 flex-shrink-0" />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [library, setLibrary] = useState<Book[]>([]);
  const [isLoadingBooks, setIsLoadingBooks] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<Language>('EN');
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [formatFilter, setFormatFilter] = useState<BookFormat | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string[]>(['All']);
  const [authorFilter, setAuthorFilter] = useState<string[]>(['All']);
  const [publisherFilter, setPublisherFilter] = useState<string[]>(['All']);
  const [sortOption, setSortOption] = useState<string>('Featured');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 20;
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      const id = Date.now();
      setToasts(prev => [...prev, { id, message, type }]);
      setTimeout(() => { setToasts(prev => prev.filter(t => t.id !== id)); }, 3000);
  };
  const removeToast = (id: number) => { setToasts(prev => prev.filter(t => t.id !== id)); };

  const categories = ['All', ...Array.from(new Set(BOOKS.map(b => b.category))).sort()] as string[];
  const authors = ['All', ...Array.from(new Set(BOOKS.map(b => b.author))).sort()] as string[];
  const publishers = ['All', ...Array.from(new Set(BOOKS.map(b => b.publisher))).filter(Boolean).sort()] as string[];
  const bestSellers = BOOKS.filter(b => b.isBestSeller && !b.isPreOrder).slice(0, 10);
  const newArrivals = BOOKS.filter(b => b.isNewArrival && !b.isPreOrder).slice(0, 10);
  const promotions = BOOKS.filter(b => b.discount && !b.isPreOrder).slice(0, 4);
  const preOrders = BOOKS.filter(b => b.isPreOrder).slice(0, 10);

  const sortOptions: SortOption[] = [
    { label: 'Featured', icon: Sparkles },
    { label: 'Price: Low to High', icon: ArrowUpNarrowWide },
    { label: 'Price: High to Low', icon: ArrowDownWideNarrow },
    { label: 'Customer Rating', icon: Star },
    { label: 'Newest Arrivals', icon: History },
    { label: 'Best Savings', icon: Percent }
  ];

  const t = {
    EN: {
      nav: { home: 'Home', blog: 'Blog', about: 'About', contact: 'Contact', library: 'My Library', search: 'Search...' },
      hero: { welcomePre: 'Explore', welcomePost: '', subtitle: 'Premium Print, E-Books & Audiobooks for the discerning reader.', allFormats: 'All Formats', category: 'Genre', author: 'Writer', publisher: 'Publisher' },
      sections: { preOrders: 'Pre-orders', promotions: 'Special Offers', bestSellers: 'Most Popular', newArrivals: 'Just Arrived', browse: 'Full Catalog' }
    },
    MM: {
      nav: { home: 'ပင်မစာမျက်နှာ', blog: 'ဘလော့ဂ်', about: 'ကျွန်ုပ်တို့အကြောင်း', contact: 'ဆက်သွယ်ရန်', library: 'စာကြည့်တိုက်', search: 'ရှာဖွေရန်...' },
      hero: { welcomePre: '', welcomePost: 'ကို စတင်ရှာဖွေပါ', subtitle: 'အရည်အသွေးမြင့် ပုံနှိပ်စာအုပ်များ၊ E-Books နှင့် အော်ဒီယိုစာအုပ်များကို တစ်နေရာတည်းတွင်။', allFormats: 'အားလုံး', category: 'ကဏ္ဍ', author: 'စာရေးဆရာ', publisher: 'ထုတ်ဝေသူ' },
      sections: { preOrders: 'ကြိုတင်မှာယူရန်', promotions: 'အထူးပရိုးမိုးရှင်း', bestSellers: 'လူကြိုက်အများဆုံး', newArrivals: 'အသစ်ထွက်စာအုပ်များ', browse: 'စာအုပ်များအားလုံး' }
    },
    TH: {
      nav: { home: 'หน้าแรก', blog: 'บล็อก', about: 'เกี่ยวกับเรา', contact: 'ติดต่อ', library: 'ห้องสมุดของฉัน', search: 'ค้นหา...' },
      hero: { welcomePre: 'สำรวจ', welcomePost: '', subtitle: 'หนังสือเล่ม อีบุ๊ค และหนังสือเสียงระดับพรีเมียมสำหรับนักอ่านตัวยง', allFormats: 'ทั้งหมด', category: 'หมวดหมู่', author: 'ผู้แต่ง', publisher: 'สำนักพิมพ์' },
      sections: { preOrders: 'สั่งจองล่วงหน้า', promotions: 'โปรโมชั่นพิเศษ', bestSellers: 'ยอดนิยม', newArrivals: 'มาใหม่', browse: 'คอลเลกชันทั้งหมด' }
    },
    ZH: {
      nav: { home: '首页', blog: '博客', about: '关于我们', contact: '联系我们', library: '我的图书馆', search: '搜索...' },
      hero: { welcomePre: '探索', welcomePost: '', subtitle: '为挑剔的读者提供优质的纸质书、电子书和有声读物。', allFormats: '所有格式', category: '类别', author: '作者', publisher: '出版社' },
      sections: { preOrders: '预订', promotions: '特别优惠', bestSellers: '最受欢迎', newArrivals: '新品', browse: '完整目录' }
    }
  }[language];

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('ubook_theme') as 'light' | 'dark';
      if (savedTheme) { setTheme(savedTheme); document.documentElement.classList.toggle('dark', savedTheme === 'dark'); }
    } catch (e) {}
    const safeParse = (key: string, setter: (val: any) => void) => { try { const item = localStorage.getItem(key); if (item) setter(JSON.parse(item)); } catch (e) {} };
    safeParse('ubook_library', setLibrary);
    safeParse('ubook_user', setUser);
    safeParse('ubook_orders', setOrders);
    safeParse('ubook_subs', setSubscriptions);
    const timer = setTimeout(() => setIsLoadingBooks(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => { const newTheme = theme === 'dark' ? 'light' : 'dark'; setTheme(newTheme); localStorage.setItem('ubook_theme', newTheme); document.documentElement.classList.toggle('dark'); };
  const toggleLanguage = () => { const langs: Language[] = ['EN', 'MM', 'TH', 'ZH']; const currentIndex = langs.indexOf(language); setLanguage(langs[(currentIndex + 1) % langs.length]); };
  useEffect(() => { if (!isLoadingBooks) setCurrentPage(1); }, [formatFilter, categoryFilter, authorFilter, publisherFilter, sortOption]);

  const handleLogin = (name: string, email: string) => {
      const newUser: User = { name, email, memberId: `UB-${Math.floor(1000 + Math.random() * 9000)}`, joinDate: new Date().toLocaleDateString(), avatarUrl: `https://ui-avatars.com/api/?name=${name}&background=FBC02D&color=000` };
      setUser(newUser);
      localStorage.setItem('ubook_user', JSON.stringify(newUser));
      addToast(`Welcome back, ${name}!`, 'success');
  };
  const handleLogout = () => { setUser(null); localStorage.removeItem('ubook_user'); setCurrentView('HOME'); addToast('Logged out', 'info'); };
  const handleUpdateUser = (name: string, email: string, avatarUrl?: string) => { if (user) { const updated = { ...user, name, email, avatarUrl }; setUser(updated); localStorage.setItem('ubook_user', JSON.stringify(updated)); addToast('Profile updated', 'success'); } };

  const handleAddToCart = (book: Book) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) { addToast('Updated quantity', 'success'); return prev.map((item) => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item); }
      addToast('Added to cart', 'success');
      return [...prev, { ...book, quantity: 1 }];
    });
  };
  const handleUpdateCartQuantity = (id: string, delta: number) => { setCart((prev) => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)); };
  const handleRemoveFromCart = (id: string) => { setCart((prev) => prev.filter(item => item.id !== id)); addToast('Removed from cart', 'info'); };
  const handleViewDetails = (book: Book) => { setSelectedBook(book); setCurrentView('DETAILS'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleSubscribe = (partnerId: number, partnerName: string, price: number, method: PaymentMethod, url: string, months: number) => {
      const expiry = new Date(); expiry.setMonth(expiry.getMonth() + months);
      const sub: Subscription = { id: `S-${Date.now()}`, partnerId, partnerName, planName: `${months} Months`, startDate: new Date().toLocaleDateString(), expiryDate: expiry.toLocaleDateString(), status: 'ACTIVE', price, paymentMethod: method, username: `user.${Math.floor(Math.random()*999)}@ubook.st`, password: 'AccessPass2024!', loginUrl: url };
      const updatedSubs = [...subscriptions, sub]; setSubscriptions(updatedSubs); localStorage.setItem('ubook_subs', JSON.stringify(updatedSubs));
      const order: Order = { id: `O-S-${Date.now()}`, date: new Date().toLocaleString(), items: [{ ...BOOKS[0], id: `S-${partnerId}`, title: `${partnerName} Access`, quantity: 1, price }], total: price, paymentMethod: method };
      setOrders([order, ...orders]); localStorage.setItem('ubook_orders', JSON.stringify([order, ...orders]));
      addToast('Subscription activated!', 'success');
  };

  const handleCheckoutComplete = (method: PaymentMethod, info: ShippingInfo) => {
    const digital = cart.filter(item => item.format !== BookFormat.PRINT);
    const uniqueLib = Array.from(new Map([...library, ...digital].map(item => [item.id, item])).values());
    setLibrary(uniqueLib); localStorage.setItem('ubook_library', JSON.stringify(uniqueLib)); 
    const order: Order = { id: `ORD-${Date.now()}`, date: new Date().toLocaleString(), items: [...cart], total: cartTotal, paymentMethod: method, shippingInfo: info };
    setOrders([order, ...orders]); localStorage.setItem('ubook_orders', JSON.stringify([order, ...orders]));
    setCart([]); setCurrentView('ACCOUNT'); addToast('Order successful!', 'success');
  };

  const filteredBooks = BOOKS.filter(b => {
      const mFormat = formatFilter === 'ALL' || b.format === formatFilter;
      const mCat = categoryFilter.includes('All') || categoryFilter.includes(b.category);
      const mAuth = authorFilter.includes('All') || authorFilter.includes(b.author);
      const mPub = publisherFilter.includes('All') || publisherFilter.includes(b.publisher);
      return mFormat && mCat && mAuth && mPub;
  }).sort((a, b) => {
      switch (sortOption) {
          case 'Price: Low to High': return a.price - b.price;
          case 'Price: High to Low': return b.price - a.price;
          case 'Customer Rating': return b.rating - a.rating;
          case 'Newest Arrivals': return (new Date(b.publicationDate || 0).getTime()) - (new Date(a.publicationDate || 0).getTime());
          case 'Best Savings': return (b.discount || 0) - (a.discount || 0);
          case 'Featured': return (a.isBestSeller === b.isBestSeller) ? 0 : a.isBestSeller ? -1 : 1;
          default: return 0;
      }
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPages = Math.ceil(filteredBooks.length / ITEMS_PER_PAGE);
  const currentBooks = filteredBooks.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
      <div className="flex items-center space-x-3 mb-6 sm:mb-10"><div className="p-2 sm:p-2.5 bg-[#FBC02D]/10 rounded-2xl border border-[#FBC02D]/20"><Icon className="w-5 h-5 text-[#1E3A8A] dark:text-[#FBC02D]" /></div><h2 className="text-lg md:text-2xl font-black text-slate-800 dark:text-white tracking-tight uppercase">{title}</h2></div>
  );

  return (
    <div className="min-h-screen flex flex-col relative transition-colors duration-500 selection:bg-[#FBC02D] selection:text-black overflow-x-hidden">
      <Background />
      <WelcomeOffer />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <Navbar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} currentView={currentView} onNavigate={(view) => { setCurrentView(view); window.scrollTo({ top: 0, behavior: 'smooth' }); }} onSelectBook={handleViewDetails} user={user} theme={theme} onToggleTheme={toggleTheme} language={language} onToggleLanguage={toggleLanguage} navTranslations={t.nav} />
      
      <main className="pt-20 md:pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto w-full flex-grow">
        {currentView === 'HOME' && (
          <div className="space-y-12 sm:space-y-24 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Ultra Modern Hero */}
            <div className="glass-card rounded-[2rem] md:rounded-[3.5rem] p-6 sm:p-12 md:p-20 text-center relative overflow-hidden border border-[#FBC02D]/10 bg-gradient-to-br from-white/40 to-slate-50/20 dark:from-slate-800/40 dark:to-slate-900/60">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>
                <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#FBC02D]/10 rounded-full filter blur-[100px] animate-blob"></div>
                <div className="relative z-10 max-w-5xl mx-auto">
                    <h1 className="text-3xl sm:text-6xl md:text-8xl font-black mb-6 tracking-tighter text-[#1E3A8A] dark:text-white leading-[0.9] uppercase">
                        {t.hero.welcomePre} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] via-[#FBC02D] to-[#E53935]">U Book</span> {t.hero.welcomePost}
                    </h1>
                    <p className="text-sm sm:text-xl text-slate-500 dark:text-white/60 max-w-2xl mx-auto mb-8 sm:mb-12 font-bold uppercase tracking-widest">{t.hero.subtitle}</p>
                    
                    {/* Format Tabs */}
                    <div className="flex overflow-x-auto pb-4 mb-8 sm:mb-12 scrollbar-hide snap-x justify-start md:justify-center gap-2 px-1">
                        {(['ALL', BookFormat.PRINT, BookFormat.EBOOK, BookFormat.AUDIO] as const).map((f) => (
                            <button key={f} onClick={() => setFormatFilter(f)} className={`px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap snap-center border ${formatFilter === f ? 'bg-[#FBC02D] text-black border-[#FBC02D] shadow-xl scale-105' : 'bg-white/40 dark:bg-white/5 text-slate-500 dark:text-white/40 border-slate-100 dark:border-white/5'}`}>
                                {f === 'ALL' ? t.hero.allFormats : f}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <MultiSelectDropdown label={t.hero.category} selected={categoryFilter} options={categories} onChange={setCategoryFilter} />
                        <MultiSelectDropdown label={t.hero.author} selected={authorFilter} options={authors} onChange={setAuthorFilter} />
                        <MultiSelectDropdown label={t.hero.publisher} selected={publisherFilter} options={publishers} onChange={setPublisherFilter} />
                        <SortDropdown label="Organize" value={sortOption} options={sortOptions} onChange={setSortOption} />
                    </div>
                    
                    {filteredBooks.length > 0 && (
                        <p className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{filteredBooks.length} titles discovered</p>
                    )}
                </div>
            </div>

            {/* Gallery States */}
            {isLoadingBooks ? (
               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
                   {Array.from({ length: 10 }).map((_, i) => <BookCardSkeleton key={i} />)}
               </div>
            ) : filteredBooks.length === 0 ? (
                <div className="py-20 sm:py-40 text-center glass-card rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-white/10 animate-in zoom-in-95 duration-500 max-w-2xl mx-auto">
                    <div className="w-20 h-20 sm:w-24 h-24 bg-[#E53935]/5 rounded-full flex items-center justify-center mx-auto mb-8 text-[#E53935]"><SearchX className="w-10 h-10 sm:w-12 sm:h-12" /></div>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#1E3A8A] dark:text-white uppercase tracking-tight mb-4">No Matching Books</h2>
                    <button onClick={() => { setFormatFilter('ALL'); setCategoryFilter(['All']); setAuthorFilter(['All']); setPublisherFilter(['All']); }} className="px-8 py-4 sm:px-10 sm:py-5 bg-[#FBC02D] text-black rounded-2xl font-black uppercase tracking-widest text-[10px] sm:text-[11px] shadow-2xl flex items-center mx-auto gap-3 hover:scale-105 active:scale-95 transition-all"><RotateCcw className="w-4 h-4" /> Reset Filters</button>
                </div>
            ) : (
                <>
                    {preOrders.length > 0 && currentPage === 1 && (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
                            <SectionHeader title={t.sections.preOrders} icon={CalendarClock} />
                            <div className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 sm:pb-10 -mx-4 px-4 scrollbar-hide snap-x">
                                {preOrders.map(book => (
                                    <div key={book.id} className="min-w-[240px] sm:min-w-[280px] w-[240px] sm:w-[280px] snap-center">
                                        <BookCard book={book} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {promotions.length > 0 && currentPage === 1 && (
                        <div>
                            <SectionHeader title={t.sections.promotions} icon={Tag} />
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                                {promotions.map(book => (
                                    <div key={book.id} className="glass-card p-4 sm:p-5 rounded-[2rem] flex items-center space-x-4 sm:space-x-5 border border-[#E53935]/10 bg-gradient-to-br from-red-50/30 to-white/40 dark:from-red-900/10 dark:to-transparent cursor-pointer group hover:shadow-2xl transition-all active:scale-98" onClick={() => handleViewDetails(book)}>
                                        <div className="relative shrink-0">
                                            <img src={book.coverUrl} className="w-16 h-24 sm:w-20 sm:h-28 object-cover rounded-xl shadow-xl group-hover:scale-105 transition-all" alt={book.title} />
                                            <div className="absolute -top-2 -right-2 bg-[#E53935] text-white text-[8px] font-black px-2 py-1 rounded-lg">-{book.discount}%</div>
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-black text-slate-800 dark:text-white line-clamp-1 mb-1 text-[13px] sm:text-sm uppercase tracking-tight">{book.title}</h3>
                                            <p className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase mb-2 sm:mb-3 tracking-widest">{book.author}</p>
                                            <div className="flex items-baseline space-x-2">
                                                <span className="font-black text-[#E53935] text-base sm:text-lg tracking-tighter">{book.price.toLocaleString()} Ks</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div id="collection" className="pt-8 sm:pt-10 border-t border-slate-100 dark:border-white/5">
                        <SectionHeader title={t.sections.browse} icon={ShoppingBag} />
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 md:gap-8">
                            {currentBooks.map((book) => (
                                <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} />
                            ))}
                        </div>
                        
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center space-x-2 mt-12 sm:mt-20 mb-10">
                                <button onClick={() => { setCurrentPage(p => Math.max(1, p-1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }} disabled={currentPage === 1} className="p-3 sm:p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-slate-100 dark:border-white/10 text-slate-500 disabled:opacity-20 hover:bg-[#FBC02D] hover:text-black transition-all shadow-md active:scale-90">
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <div className="flex space-x-1 sm:space-x-1.5 p-1 sm:p-1.5 bg-slate-100 dark:bg-white/5 rounded-[1.5rem] border border-slate-100 dark:border-white/10 overflow-x-auto max-w-[180px] sm:max-w-none scrollbar-hide">
                                    {Array.from({ length: totalPages }).map((_, i) => (
                                        <button key={i} onClick={() => { setCurrentPage(i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`min-w-[40px] sm:min-w-[44px] h-10 sm:h-11 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all ${currentPage === i + 1 ? 'bg-[#FBC02D] text-black shadow-lg scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}>
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>
                                <button onClick={() => { setCurrentPage(p => Math.min(totalPages, p+1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }} disabled={currentPage === totalPages} className="p-3 sm:p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-slate-100 dark:border-white/10 text-slate-500 disabled:opacity-20 hover:bg-[#FBC02D] hover:text-black transition-all shadow-md active:scale-90">
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </div>
                </>
            )}
          </div>
        )}

        {currentView === 'DETAILS' && selectedBook && (
          <ProductDetails book={selectedBook} onBack={() => setCurrentView('HOME')} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} onFilterByAuthor={(a) => { setAuthorFilter([a]); setCurrentView('HOME'); }} />
        )}
        {currentView === 'BLOG' && <Blog />}
        {currentView === 'ABOUT' && <AboutUs />}
        {currentView === 'CONTACT' && <ContactUs />}
        {currentView === 'LIBRARY' && <ELibrary books={library} subscriptions={subscriptions} onSubscribe={handleSubscribe} onBrowse={() => { setFormatFilter(BookFormat.EBOOK); setCurrentView('HOME'); }} user={user} />}
        {currentView === 'ACCOUNT' && <Account user={user} orders={orders} subscriptions={subscriptions} onLogin={handleLogin} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />}
        {currentView === 'CHECKOUT' && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
            {cart.length > 0 ? (
                <Checkout cart={cart} total={cartTotal} onBack={() => setCurrentView('HOME')} onComplete={handleCheckoutComplete} onUpdateQuantity={handleUpdateCartQuantity} onRemoveItem={handleRemoveFromCart} />
            ) : (
                <div className="py-20 sm:py-40 text-center glass-card rounded-[3.5rem] border border-slate-200 dark:border-white/10 max-w-2xl mx-auto shadow-2xl px-6">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8"><ShoppingBag className="w-10 h-10 text-slate-300 dark:text-slate-600" /></div>
                    <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A8A] dark:text-white uppercase tracking-tight mb-8">Cart Empty</h2>
                    <button onClick={() => setCurrentView('HOME')} className="w-full sm:w-auto px-10 sm:px-14 py-5 sm:py-6 rounded-3xl bg-[#FBC02D] hover:bg-yellow-400 text-black font-black uppercase tracking-[0.2em] text-[10px] sm:text-[11px] shadow-2xl transition-all hover:scale-105 active:scale-95">Explore Catalog</button>
                </div>
            )}
          </div>
        )}
      </main>
      
      <footer className="bg-[#1E3A8A] dark:bg-[#0f172a] py-12 sm:py-20 text-center text-white relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
            <div className="flex items-center space-x-4 mb-12 sm:mb-16">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Youtube, label: 'YouTube' }
                ].map((s, i) => (
                  <a key={i} href="#" className="p-3 sm:p-4 bg-white/5 hover:bg-[#FBC02D] hover:text-[#1E3A8A] rounded-[1.25rem] sm:rounded-[1.5rem] transition-all hover:scale-110 active:scale-95 border border-white/5">
                    <s.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                ))}
            </div>
            <div className="h-px w-20 sm:w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8 sm:mb-12"></div>
            <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.5em] text-white/30 mb-2">&copy; 2024 U Book Store. Yangon, Myanmar.</p>
            <p className="text-[8px] sm:text-[9px] font-bold text-white/10 uppercase tracking-[0.1em] sm:tracking-[0.2em]">Crafted for the modern reader.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;