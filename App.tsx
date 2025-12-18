import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Background from './components/Background';
import BookCard from './components/BookCard';
import BookCardSkeleton from './components/BookCardSkeleton';
import Checkout from './components/Checkout';
import ELibrary from './components/ELibrary';
import ProductDetails from './components/ProductDetails';
import Account from './components/Account';
import Blog from './components/Blog';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import WelcomeOffer from './components/WelcomeOffer';
import { BOOKS } from './constants';
import { Book, CartItem, ViewState, BookFormat, User, Order, PaymentMethod, Subscription, ShippingInfo, Language } from './types';
import { ChevronLeft, ChevronRight, Filter, ShoppingBag, ChevronDown, Check, TrendingUp, Sparkles, Tag, ArrowUpDown, CalendarClock, X, Info, Facebook, Instagram, Youtube } from 'lucide-react';

interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}

const ToastContainer: React.FC<{ toasts: Toast[], removeToast: (id: number) => void }> = ({ toasts, removeToast }) => {
    return (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-sm px-4 pointer-events-none">
            {toasts.map((toast) => (
                <div key={toast.id} className={`pointer-events-auto animate-fade-in-up flex items-center justify-between p-4 rounded-xl shadow-2xl border backdrop-blur-md ${toast.type === 'success' ? 'bg-emerald-500/90 text-white border-emerald-400/50' : toast.type === 'error' ? 'bg-red-500/90 text-white border-red-400/50' : 'bg-slate-800/90 text-white border-slate-600/50'}`}>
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
            {label && <label className="text-[10px] font-black text-slate-400 uppercase mb-1.5 block text-left ml-1 tracking-widest">{label}</label>}
            <button onClick={() => setIsOpen(!isOpen)} className={`w-full flex items-center justify-between bg-white/40 dark:bg-white/5 border rounded-xl px-4 py-3.5 text-black dark:text-white transition-all shadow-sm ${isOpen ? 'border-[#FBC02D] ring-2 ring-[#FBC02D]/10' : 'border-blue-900/5 dark:border-white/10 hover:border-[#FBC02D]'}`}>
                <span className="truncate mr-2 text-sm font-bold">{displayValue}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute z-50 top-full mt-2 w-full bg-white/95 dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-200 p-1">
                    {options.map(opt => {
                        const isSelected = selected.includes(opt);
                        return (
                            <button key={opt} onClick={() => handleSelect(opt)} className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors flex items-center justify-between ${isSelected ? 'bg-yellow-50 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 font-black' : 'text-slate-700 dark:text-white/80 hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                                <span className="truncate">{opt}</span>
                                {isSelected && <Check className="w-4 h-4 flex-shrink-0 ml-2" />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

const Dropdown = ({ label, value, options, onChange }: { label: string, value: string, options: string[], onChange: (val: string) => void }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setIsOpen(false); };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    return (
        <div className="relative" ref={ref}>
            {label && <label className="text-[10px] font-black text-slate-400 uppercase mb-1.5 block text-left ml-1 tracking-widest">{label}</label>}
            <button onClick={() => setIsOpen(!isOpen)} className={`w-full flex items-center justify-between bg-white/40 dark:bg-white/5 border rounded-xl px-4 py-3.5 text-black dark:text-white transition-all shadow-sm ${isOpen ? 'border-[#FBC02D] ring-2 ring-[#FBC02D]/10' : 'border-blue-900/5 dark:border-white/10 hover:border-[#FBC02D]'}`}>
                <span className="truncate mr-2 text-sm font-bold">{value}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute z-50 top-full mt-2 w-full bg-white/95 dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-200 p-1">
                    {options.map(opt => (
                        <button key={opt} onClick={() => { onChange(opt); setIsOpen(false); }} className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors flex items-center justify-between ${value === opt ? 'bg-yellow-50 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 font-black' : 'text-slate-700 dark:text-white/80 hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                            <span className="truncate">{opt}</span>
                            {value === opt && <Check className="w-4 h-4 flex-shrink-0 ml-2" />}
                        </button>
                    ))}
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
  const [sortOption, setSortOption] = useState<string>('Relevance');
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
  const bestSellers = BOOKS.filter(b => b.isBestSeller && !b.isPreOrder).slice(0, 5);
  const newArrivals = BOOKS.filter(b => b.isNewArrival && !b.isPreOrder).slice(0, 5);
  const promotions = BOOKS.filter(b => b.discount && !b.isPreOrder).slice(0, 3);
  const preOrders = BOOKS.filter(b => b.isPreOrder).slice(0, 5);

  const t = {
    EN: {
      nav: { home: 'Home', blog: 'Blog', about: 'About', contact: 'Contact', library: 'My Library', search: 'Search...' },
      hero: { welcomePre: 'Welcome to', welcomePost: '', subtitle: 'Your portal to endless knowledge. E-Books, Audiobooks, and Prints all in one vibrant space.', allFormats: 'All Formats', category: 'Category', author: 'Author', publisher: 'Publisher' },
      sections: { preOrders: 'Pre-orders & Upcoming', promotions: 'Special Promotions', bestSellers: 'Best Sellers', newArrivals: 'New Arrivals', browse: 'Browse Collection' }
    },
    MM: {
      nav: { home: 'ပင်မစာမျက်နှာ', blog: 'ဘလော့ဂ်', about: 'ကျွန်ုပ်တို့အကြောင်း', contact: 'ဆက်သွယ်ရန်', library: 'စာကြည့်တိုက်', search: 'ရှာဖွေရန်...' },
      hero: { welcomePre: '', welcomePost: 'မှ ကြိုဆိုပါသည်', subtitle: 'အသိပညာဗဟုသုတများဆီသို့ သင့်ရဲ့တံခါးပေါက်။ E-Books၊ အော်ဒီယိုစာအုပ်များနှင့် ပုံနှိပ်စာအုပ်များ အားလုံးတစ်နေရာတည်းတွင်။', allFormats: 'ပုံစံအားလုံး', category: 'ကဏ္ဍ', author: 'စာရေးဆရာ', publisher: 'ထုတ်ဝေသူ' },
      sections: { preOrders: 'ကြိုတင်မှာယူမှုများနှင့် နောက်ထွက်မည့်စာအုပ်များ', promotions: 'အထူးပရိုးမိုးရှင်းများ', bestSellers: 'အရောင်းရဆုံးစာအုပ်များ', newArrivals: 'အသစ်ရောက်စာအုပ်များ', browse: 'စာအုပ်အားလုံးကို ကြည့်ရှုရန်' }
    },
    TH: {
      nav: { home: 'หน้าแรก', blog: 'บล็อก', about: 'เกี่ยวกับเรา', contact: 'ติดต่อ', library: 'ห้องสมุดของฉัน', search: 'ค้นหา...' },
      hero: { welcomePre: 'ยินดีต้อนรับสู่', welcomePost: '', subtitle: 'ประตูสู่ความรู้อันไร้ขีดจำกัด อีบุ๊ค หนังสือเสียง และหนังสือเล่ม ทั้งหมดในที่เดียว', allFormats: 'ทุกรูปแบบ', category: 'หมวดหมู่', author: 'ผู้แต่ง', publisher: 'สำนักพิมพ์' },
      sections: { preOrders: 'สั่งจองล่วงหน้า', promotions: 'โปรโมชั่นพิเศษ', bestSellers: 'หนังสือขายดี', newArrivals: 'มาใหม่', browse: 'เลือกซื้อหนังสือ' }
    },
    ZH: {
      nav: { home: '首页', blog: '博客', about: '关于我们', contact: '联系我们', library: '我的图书馆', search: '搜索...' },
      hero: { welcomePre: '欢迎来到', welcomePost: '', subtitle: '您的无限知识门户。电子书、有声读物和纸质书，全都在一个充满活力的空间。', allFormats: '所有格式', category: '类别', author: '作者', publisher: '出版社' },
      sections: { preOrders: '预订和即将推出', promotions: '特别促销', bestSellers: '畅销书', newArrivals: '新品上架', browse: '浏览系列' }
    }
  }[language];

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('ubook_theme') as 'light' | 'dark';
      if (savedTheme) { setTheme(savedTheme); document.documentElement.classList.toggle('dark', savedTheme === 'dark'); } else { setTheme('light'); document.documentElement.classList.remove('dark'); }
    } catch (e) {}
    const safeParse = (key: string, setter: (val: any) => void) => { try { const item = localStorage.getItem(key); if (item) setter(JSON.parse(item)); } catch (e) {} };
    safeParse('ubook_library', setLibrary);
    safeParse('ubook_user', setUser);
    safeParse('ubook_orders', setOrders);
    safeParse('ubook_subs', setSubscriptions);
    const timer = setTimeout(() => setIsLoadingBooks(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => { const newTheme = theme === 'dark' ? 'light' : 'dark'; setTheme(newTheme); localStorage.setItem('ubook_theme', newTheme); document.documentElement.classList.toggle('dark'); };
  const toggleLanguage = () => { const langs: Language[] = ['EN', 'MM', 'TH', 'ZH']; const currentIndex = langs.indexOf(language); const nextIndex = (currentIndex + 1) % langs.length; setLanguage(langs[nextIndex]); };
  useEffect(() => setCurrentPage(1), [formatFilter, categoryFilter, authorFilter, publisherFilter, sortOption]);

  const handleLogin = (name: string, email: string) => {
      const newUser: User = { name, email, memberId: `UB-${Math.floor(Math.random() * 10000)}`, joinDate: new Date().toLocaleDateString(), avatarUrl: `https://ui-avatars.com/api/?name=${name}&background=FBC02D&color=000` };
      setUser(newUser);
      localStorage.setItem('ubook_user', JSON.stringify(newUser));
      addToast(`Welcome back, ${name}!`, 'success');
  };
  const handleLogout = () => { setUser(null); localStorage.removeItem('ubook_user'); setCurrentView('HOME'); addToast('Successfully logged out', 'info'); };
  
  const handleUpdateUser = (name: string, email: string, avatarUrl?: string) => { 
    if (user) { 
      const updatedUser = { ...user, name, email, avatarUrl }; 
      setUser(updatedUser); 
      localStorage.setItem('ubook_user', JSON.stringify(updatedUser)); 
      addToast('Profile updated successfully', 'success'); 
    } 
  };

  const handleAddToCart = (book: Book) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) { addToast(`Updated quantity for "${book.title}"`, 'success'); return prev.map((item) => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item); }
      addToast(`Added "${book.title}" to cart`, 'success');
      return [...prev, { ...book, quantity: 1 }];
    });
  };
  const handleUpdateCartQuantity = (id: string, delta: number) => { setCart((prev) => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)); };
  const handleRemoveFromCart = (id: string) => { setCart((prev) => prev.filter(item => item.id !== id)); addToast('Item removed from cart', 'info'); };
  const handleViewDetails = (book: Book) => { setSelectedBook(book); setCurrentView('DETAILS'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleSubscribe = (partnerId: number, partnerName: string, price: number, paymentMethod: PaymentMethod, loginUrl: string, durationMonths: number) => {
      const today = new Date();
      const expiry = new Date();
      expiry.setMonth(today.getMonth() + durationMonths);
      
      const randomId = Math.floor(1000 + Math.random() * 9000);
      const generatedUsername = `${partnerName.split(' ')[0].toLowerCase()}.${randomId}@ubook.store`;
      const generatedPassword = `Pass!${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

      const newSub: Subscription = {
          id: `SUB-${Date.now()}`,
          partnerId,
          partnerName,
          planName: `${durationMonths} Months Premium`,
          startDate: today.toLocaleDateString(),
          expiryDate: expiry.toLocaleDateString(),
          status: 'ACTIVE',
          price,
          paymentMethod,
          username: generatedUsername,
          password: generatedPassword,
          loginUrl
      };

      const updatedSubs = [...subscriptions, newSub];
      setSubscriptions(updatedSubs);
      localStorage.setItem('ubook_subs', JSON.stringify(updatedSubs));
      
      const newOrder: Order = {
          id: `ORD-SUB-${Date.now()}`,
          date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
          items: [{ id: `SUB-${partnerId}`, title: `${partnerName} ${durationMonths}M Access`, author: partnerName, price, coverUrl: '', format: BookFormat.EBOOK, description: 'Academic Access', rating: 5, category: 'Subscription', publisher: 'Partner', quantity: 1 }],
          total: price,
          paymentMethod
      };
      setOrders([newOrder, ...orders]);
      localStorage.setItem('ubook_orders', JSON.stringify([newOrder, ...orders]));
      addToast(`Subscription to ${partnerName} activated!`, 'success');
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutComplete = (paymentMethod: PaymentMethod, shippingInfo: ShippingInfo) => {
    const digitalItems = cart.filter(item => item.format === BookFormat.EBOOK || item.format === BookFormat.AUDIO);
    const uniqueLibrary = Array.from(new Map([...library, ...digitalItems].map(item => [item.id, item])).values());
    setLibrary(uniqueLibrary);
    localStorage.setItem('ubook_library', JSON.stringify(uniqueLibrary)); 
    const newOrder: Order = { id: `ORD-${Date.now()}`, date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(), items: [...cart], total: cartTotal, paymentMethod, shippingInfo };
    setOrders([newOrder, ...orders]);
    localStorage.setItem('ubook_orders', JSON.stringify([newOrder, ...orders]));
    setCart([]);
    setCurrentView('ACCOUNT'); 
    addToast('Order placed successfully!', 'success');
  };

  const filteredBooks = BOOKS.filter(b => {
      const matchesFormat = formatFilter === 'ALL' || b.format === formatFilter;
      const matchesCategory = categoryFilter.includes('All') || categoryFilter.includes(b.category);
      const matchesAuthor = authorFilter.includes('All') || authorFilter.includes(b.author);
      const matchesPublisher = publisherFilter.includes('All') || publisherFilter.includes(b.publisher);
      return matchesFormat && matchesCategory && matchesAuthor && matchesPublisher;
  }).sort((a, b) => {
      switch (sortOption) {
          case 'Price: Low to High': return a.price - b.price;
          case 'Price: High to Low': return b.price - a.price;
          case 'Top Rated': return b.rating - a.rating;
          case 'Newest': return (new Date(b.publicationDate || 0).getTime()) - (new Date(a.publicationDate || 0).getTime());
          default: return 0;
      }
  });

  const totalPages = Math.ceil(filteredBooks.length / ITEMS_PER_PAGE);
  const currentBooks = filteredBooks.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const handlePageChange = (page: number) => { if (page >= 1 && page <= totalPages) { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
  const getFilterButtonStyle = (format: BookFormat | 'ALL', isActive: boolean) => isActive ? 'bg-[#FBC02D] text-black shadow-lg border-[#FBC02D] font-black scale-105' : 'bg-white/30 text-slate-600 hover:bg-[#FBC02D] hover:text-black border border-blue-900/5 dark:bg-white/5 dark:text-white/80';
  const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
      <div className="flex items-center space-x-3 mb-8"><div className="p-2.5 bg-blue-900/5 dark:bg-white/10 rounded-xl border border-blue-900/5"><Icon className="w-5 h-5 text-[#1E3A8A] dark:text-white" /></div><h2 className="text-xl md:text-2xl font-black text-slate-800 dark:text-white tracking-tight uppercase">{title}</h2></div>
  );

  return (
    <div className="min-h-screen flex flex-col relative text-slate-900 dark:text-slate-100 transition-colors duration-500 selection:bg-[#FBC02D] selection:text-black overflow-x-hidden">
      <Background />
      <WelcomeOffer />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <Navbar cartCount={cartCount} currentView={currentView} onNavigate={(view) => { setCurrentView(view); window.scrollTo({ top: 0, behavior: 'smooth' }); }} onSelectBook={handleViewDetails} user={user} theme={theme} onToggleTheme={toggleTheme} language={language} onToggleLanguage={toggleLanguage} navTranslations={t.nav} />
      <main className="pt-24 md:pt-32 pb-20 px-4 sm:px-6 max-w-7xl mx-auto min-h-[85vh] w-full">
        {currentView === 'HOME' && (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="glass-card rounded-[2.5rem] p-8 md:p-14 text-center relative border border-blue-900/10 dark:border-white/5 shadow-2xl overflow-hidden bg-gradient-to-br from-white/30 to-blue-50/20 dark:from-slate-800/60 dark:to-slate-900/60">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#2E7D32]/10 to-transparent rounded-bl-full filter blur-3xl opacity-40"></div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 tracking-tight text-[#1E3A8A] dark:text-white leading-[1.1]">{t.hero.welcomePre} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] to-[#1E3A8A] dark:from-[#FBC02D] dark:to-white">U Book Store</span></h1>
                    <p className="text-lg md:text-xl text-slate-600 dark:text-white/80 max-w-2xl mx-auto mb-10 font-bold leading-relaxed">{t.hero.subtitle}</p>
                    <div className="flex flex-wrap justify-center gap-3 mb-10">{(['ALL', BookFormat.PRINT, BookFormat.EBOOK, BookFormat.AUDIO] as const).map((f) => (<button key={f} onClick={() => setFormatFilter(f)} className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 ${getFilterButtonStyle(f, formatFilter === f)}`}>{f === 'ALL' ? t.hero.allFormats : f}</button>))}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
                        <MultiSelectDropdown label={t.hero.category} selected={categoryFilter} options={categories} onChange={setCategoryFilter} />
                        <MultiSelectDropdown label={t.hero.author} selected={authorFilter} options={authors} onChange={setAuthorFilter} />
                        <MultiSelectDropdown label={t.hero.publisher} selected={publisherFilter} options={publishers} onChange={setPublisherFilter} />
                    </div>
                    <div className="max-w-3xl mx-auto flex flex-col sm:flex-row justify-center sm:justify-end items-center gap-3">
                         <div className="flex items-center space-x-2 text-slate-400"><ArrowUpDown className="w-3.5 h-3.5" /><span className="text-[10px] font-black uppercase tracking-widest">Sort by</span></div>
                         <div className="w-full sm:w-48"><Dropdown label="" value={sortOption} options={['Relevance', 'Price: Low to High', 'Price: High to Low', 'Top Rated', 'Newest']} onChange={setSortOption} /></div>
                    </div>
                </div>
            </div>
            {preOrders.length > 0 && !isLoadingBooks && (<div><SectionHeader title={t.sections.preOrders} icon={CalendarClock} /><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">{preOrders.map(book => (<BookCard key={book.id} book={book} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} />))}</div></div>)}
            {promotions.length > 0 && !isLoadingBooks && (<div className="relative"><SectionHeader title={t.sections.promotions} icon={Tag} /><div className="grid grid-cols-1 md:grid-cols-3 gap-6">{promotions.map(book => (<div key={book.id} className="glass-card p-4 md:p-5 rounded-3xl flex items-center space-x-4 border border-[#E53935]/10 bg-gradient-to-br from-red-50/40 to-white/40 dark:from-red-900/10 dark:to-transparent cursor-pointer hover:shadow-xl transition-all group" onClick={() => handleViewDetails(book)}><div className="relative flex-shrink-0"><img src={book.coverUrl} className="w-20 h-28 object-cover rounded-xl shadow-md group-hover:scale-105 transition-all" alt={book.title} /><div className="absolute -top-2 -right-2 bg-[#E53935] text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg">-{book.discount}%</div></div><div className="min-w-0 flex-1"><h3 className="font-black text-[#1E3A8A] dark:text-white line-clamp-1 mb-1 text-sm uppercase">{book.title}</h3><p className="text-[10px] font-black text-slate-400 uppercase mb-2">{book.author}</p><div className="flex items-baseline space-x-2"><span className="font-black text-[#E53935]">{book.price.toLocaleString()} Ks</span><span className="text-[10px] text-slate-400 line-through">{book.oldPrice?.toLocaleString()}</span></div></div></div>))}</div></div>)}
            {bestSellers.length > 0 && !isLoadingBooks && (<div><SectionHeader title={t.sections.bestSellers} icon={TrendingUp} /><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">{bestSellers.map(book => (<BookCard key={book.id} book={book} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} />))}</div></div>)}
            {newArrivals.length > 0 && !isLoadingBooks && (<div><SectionHeader title={t.sections.newArrivals} icon={Sparkles} /><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">{newArrivals.map(book => (<BookCard key={book.id} book={book} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} />))}</div></div>)}
            <div id="collection"><SectionHeader title={t.sections.browse} icon={ShoppingBag} /><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 min-h-[400px]">{isLoadingBooks ? (Array.from({ length: ITEMS_PER_PAGE }).map((_, idx) => (<BookCardSkeleton key={idx} />))) : (currentBooks.map((book) => (<BookCard key={book.id} book={book} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} />)))}</div></div>
            {!isLoadingBooks && totalPages > 1 && (<div className="flex justify-center items-center space-x-2 mt-12 animate-in fade-in pb-8"><button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="p-3.5 rounded-2xl bg-white/40 dark:bg-white/5 border border-blue-900/5 text-slate-600 disabled:opacity-30 transition-all"><ChevronLeft className="w-5 h-5" /></button><div className="flex space-x-2 overflow-x-auto max-w-[200px] md:max-w-none scrollbar-hide px-1">{Array.from({ length: totalPages }).map((_, idx) => (<button key={idx} onClick={() => handlePageChange(idx + 1)} className={`min-w-[44px] h-11 rounded-2xl border font-black transition-all text-sm ${currentPage === idx + 1 ? 'bg-[#FBC02D] border-[#FBC02D] text-black shadow-lg scale-105' : 'bg-white/40 dark:bg-white/5 border-blue-900/5 text-slate-400'}`}>{idx + 1}</button>))}</div><button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="p-3.5 rounded-2xl bg-white/40 dark:bg-white/5 border border-blue-900/5 text-slate-600 disabled:opacity-30 transition-all"><ChevronRight className="w-5 h-5" /></button></div>)}
          </div>
        )}
        {currentView === 'DETAILS' && selectedBook && (<ProductDetails book={selectedBook} onBack={() => setCurrentView('HOME')} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} onFilterByAuthor={(a) => { setAuthorFilter([a]); setCurrentView('HOME'); }} />)}
        {currentView === 'BLOG' && <Blog />}
        {currentView === 'ABOUT' && <AboutUs />}
        {currentView === 'CONTACT' && <ContactUs />}
        {currentView === 'LIBRARY' && (<ELibrary books={library} subscriptions={subscriptions} onSubscribe={handleSubscribe} onBrowse={() => { setFormatFilter(BookFormat.EBOOK); setCurrentView('HOME'); }} user={user} />)}
        {currentView === 'ACCOUNT' && (<Account user={user} orders={orders} subscriptions={subscriptions} onLogin={handleLogin} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />)}
        {currentView === 'CHECKOUT' && (<div className="animate-in fade-in slide-in-from-bottom-8 duration-500">{cart.length > 0 ? (<Checkout cart={cart} total={cartTotal} onBack={() => setCurrentView('HOME')} onComplete={handleCheckoutComplete} onUpdateQuantity={handleUpdateCartQuantity} onRemoveItem={handleRemoveFromCart} />) : (<div className="glass-card rounded-[2.5rem] p-16 text-center max-w-lg mx-auto mt-12 border-2 border-slate-200 dark:border-white/10 bg-white"><div className="w-20 h-20 bg-blue-900/5 rounded-full flex items-center justify-center mx-auto mb-6"><ShoppingBag className="w-10 h-10 text-slate-300" /></div><h2 className="text-2xl font-black text-[#1E3A8A] dark:text-white mb-2 uppercase">Cart Empty</h2><button onClick={() => setCurrentView('HOME')} className="mt-8 px-10 py-4 rounded-2xl bg-[#FBC02D] hover:bg-yellow-400 text-black font-black uppercase tracking-widest text-xs shadow-xl transition-all">Start Shopping</button></div>)}</div>)}
      </main>
      
      <footer className="bg-[#1E3A8A] dark:bg-[#0f172a] py-16 text-center text-white relative z-10 mt-auto border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
            {/* Social Icons Section */}
            <div className="flex items-center space-x-6 mb-12">
                <a href="#" className="p-4 bg-white/5 hover:bg-[#FBC02D] hover:text-[#1E3A8A] rounded-2xl transition-all shadow-xl hover:scale-110 active:scale-95 group">
                    <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="p-4 bg-white/5 hover:bg-[#FBC02D] hover:text-[#1E3A8A] rounded-2xl transition-all shadow-xl hover:scale-110 active:scale-95 group">
                    <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="p-4 bg-white/5 hover:bg-[#FBC02D] hover:text-[#1E3A8A] rounded-2xl transition-all shadow-xl hover:scale-110 active:scale-95 group" title="TikTok">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1 .05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
                    </svg>
                </a>
                <a href="#" className="p-4 bg-white/5 hover:bg-[#FBC02D] hover:text-[#1E3A8A] rounded-2xl transition-all shadow-xl hover:scale-110 active:scale-95 group">
                    <Youtube className="w-6 h-6" />
                </a>
            </div>

            <div className="h-px w-24 bg-white/10 mb-8"></div>

            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-2">
                &copy; 2024 U Book Store. Yangon, Myanmar.
            </p>
            <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
                Knowledge for everyone. Everyday.
            </p>
        </div>
      </footer>
    </div>
  );
};

export default App;