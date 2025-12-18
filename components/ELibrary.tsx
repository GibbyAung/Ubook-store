import React, { useState } from 'react';
import { Book, BookFormat, PaymentMethod, Subscription, User } from '../types';
import { Play, BookOpen, Globe, ExternalLink, School, Building2, CheckCircle, Smartphone, Calendar, ShoppingBag, ArrowRight, Lock, Copy, Check, Info, X, Clock, QrCode, ShieldCheck, CreditCard, ChevronRight } from 'lucide-react';

interface ELibraryProps {
  books: Book[];
  subscriptions: Subscription[];
  onSubscribe: (partnerId: number, partnerName: string, price: number, paymentMethod: PaymentMethod, loginUrl: string, durationMonths: number) => void;
  onBrowse: () => void;
  user: User | null;
}

type LibraryTab = 'SHELF' | 'PROVIDERS';
type SubscriptionDuration = 6 | 9 | 12;
type CheckoutStep = 'PLAN' | 'ACCOUNT_INFO' | 'PAYMENT' | 'PROCESS' | 'SUCCESS';

const ELibrary: React.FC<ELibraryProps> = ({ books, subscriptions, onBrowse, user, onSubscribe }) => {
  const [activeTab, setActiveTab] = useState<LibraryTab>('SHELF');
  const [purchaseModal, setPurchaseModal] = useState<{ id: number, name: string, basePrice: number, loginUrl: string } | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>('PLAN');
  const [selectedDuration, setSelectedDuration] = useState<SubscriptionDuration>(12);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(PaymentMethod.KPAY);
  const [isProcessing, setIsProcessing] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Validation for Account Info (Matching Checkout.tsx)
  const [accountInfo, setAccountInfo] = useState({
      fullName: user?.name || '',
      email: user?.email || '',
      phone: ''
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const partners = [
    { id: 1, name: 'Highlights Library', icon: School, color: 'blue', basePrice: 12000, loginUrl: 'https://www.highlightslibrary.com/login' },
    { id: 2, name: 'Gale In Context', icon: Globe, color: 'red', basePrice: 18000, loginUrl: 'https://www.gale.com/login' },
    { id: 3, name: 'Cengage Learning', icon: Building2, color: 'green', basePrice: 22000, loginUrl: 'https://login.cengage.com' },
    { id: 4, name: 'Bloomsbury Digital', icon: BookOpen, color: 'blue', basePrice: 15000, loginUrl: 'https://www.bloomsbury.com/login' },
    { id: 5, name: 'Usborne Bookshelf', icon: School, color: 'red', basePrice: 10000, loginUrl: 'https://usborne.com/login' }
  ];

  const calculatePrice = (base: number, duration: SubscriptionDuration) => {
      if (duration === 6) return base;
      if (duration === 9) return Math.floor(base * 1.4);
      return Math.floor(base * 1.7); // 12 months (Best value)
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleBuyClick = (partner: typeof partners[0]) => {
      setPurchaseModal(partner);
      setCheckoutStep('PLAN');
      setPhoneNumber('');
      setAccountInfo({ fullName: user?.name || '', email: user?.email || '', phone: '' });
      setErrors({});
  };

  const validateAccountInfo = () => {
      const newErrors: Record<string, boolean> = {};
      if (!accountInfo.fullName) newErrors.fullName = true;
      if (!accountInfo.email) newErrors.email = true;
      if (!accountInfo.phone) newErrors.phone = true;
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
  };

  const handleContinueToPayment = () => {
      if (validateAccountInfo()) {
          setCheckoutStep('PAYMENT');
      }
  };

  const handleConfirmPurchase = () => {
      if(!purchaseModal) return;
      setCheckoutStep('PROCESS');
      
      setTimeout(() => {
          const finalPrice = calculatePrice(purchaseModal.basePrice, selectedDuration);
          onSubscribe(purchaseModal.id, purchaseModal.name, finalPrice, selectedPayment, purchaseModal.loginUrl, selectedDuration);
          setCheckoutStep('SUCCESS');
      }, 2500);
  };

  const resetAndClose = () => {
      setPurchaseModal(null);
      setCheckoutStep('PLAN');
      setIsProcessing(false);
  };

  const getSubForPartner = (id: number) => subscriptions.find(s => s.partnerId === id && s.status === 'ACTIVE');
  const isShelfEmpty = books.length === 0 && subscriptions.length === 0;

  return (
    <div className="space-y-8 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 className="text-3xl font-black mb-1 text-[#1E3A8A] dark:text-white tracking-tight uppercase">Library Hub</h2>
            <p className="text-slate-500 dark:text-white/50 text-xs font-black uppercase tracking-widest">Premium Digital Assets</p>
        </div>
        <div className="flex items-center gap-3">
             <button onClick={onBrowse} className="px-5 py-3 rounded-2xl bg-[#FBC02D] hover:bg-yellow-400 text-black font-black shadow-lg transition-all flex items-center space-x-2 uppercase tracking-widest text-xs">
                <ShoppingBag className="w-4 h-4" />
                <span>Shop E-Books</span>
            </button>
            <div className="bg-slate-200 dark:bg-white/5 p-1 rounded-xl flex space-x-1 border border-slate-300 dark:border-white/10 w-fit shadow-inner">
                <button onClick={() => setActiveTab('SHELF')} className={`px-5 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'SHELF' ? 'bg-[#1E3A8A] text-white shadow-md' : 'text-slate-500 hover:bg-slate-300 dark:hover:bg-white/10'}`}>My Shelf</button>
                <button onClick={() => setActiveTab('PROVIDERS')} className={`px-5 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'PROVIDERS' ? 'bg-[#1E3A8A] text-white shadow-md' : 'text-slate-500 hover:bg-slate-300 dark:hover:bg-white/10'}`}>Partner Library</button>
            </div>
        </div>
      </div>

      {activeTab === 'SHELF' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            {isShelfEmpty ? (
                <div className="glass-card rounded-[3rem] p-16 text-center max-w-2xl mx-auto border-2 border-dashed border-slate-300 dark:border-white/10">
                    <div className="w-20 h-20 bg-blue-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6"><BookOpen className="w-10 h-10 text-[#1E3A8A] dark:text-blue-400" /></div>
                    <h3 className="text-2xl font-black mb-2 text-[#1E3A8A] dark:text-white uppercase">Shelf is Empty</h3>
                    <p className="text-slate-400 font-bold mb-10 text-sm">Activate a partner library to start reading thousands of books.</p>
                    <button onClick={() => setActiveTab('PROVIDERS')} className="px-10 py-4 rounded-2xl bg-[#1E3A8A] text-white font-black hover:bg-blue-800 transition-all shadow-xl uppercase tracking-widest text-xs">Explore Partners</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {subscriptions.map((sub) => (
                        <div key={sub.id} className="glass-card p-6 rounded-[2.5rem] border border-[#FBC02D] flex flex-col h-full shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#FBC02D]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="flex items-start justify-between mb-6 relative z-10">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-[#1E3A8A] rounded-xl flex items-center justify-center text-white shadow-lg"><School className="w-6 h-6" /></div>
                                    <div>
                                        <h3 className="font-black text-base text-[#1E3A8A] dark:text-white uppercase leading-none">{sub.partnerName}</h3>
                                        <p className="text-[9px] font-black text-[#FBC02D] uppercase tracking-widest mt-1">Premium Access</p>
                                    </div>
                                </div>
                                <div className="bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg text-[9px] font-black text-emerald-600 border border-emerald-100">ACTIVE</div>
                            </div>

                            <div className="bg-white/60 dark:bg-black/20 rounded-2xl p-5 border border-slate-100 dark:border-white/5 mb-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Username</span>
                                    <div className="flex items-center space-x-2">
                                        <code className="text-xs font-black text-slate-800 dark:text-white bg-slate-100 dark:bg-white/5 px-2 py-1 rounded">{sub.username}</code>
                                        <button onClick={() => handleCopy(sub.username || '', `${sub.id}-u`)} className="p-1 hover:text-blue-600 transition-colors">
                                            {copiedId === `${sub.id}-u` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Password</span>
                                    <div className="flex items-center space-x-2">
                                        <code className="text-xs font-black text-slate-800 dark:text-white bg-slate-100 dark:bg-white/5 px-2 py-1 rounded">{sub.password}</code>
                                        <button onClick={() => handleCopy(sub.password || '', `${sub.id}-p`)} className="p-1 hover:text-blue-600 transition-colors">
                                            {copiedId === `${sub.id}-p` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto pt-4 border-t border-dashed border-slate-100 dark:border-white/10 space-y-4">
                                <div className="flex justify-between text-[9px] font-black uppercase text-slate-400 tracking-widest px-1">
                                    <span>Renews</span>
                                    <span className="text-slate-800 dark:text-white">{sub.expiryDate}</span>
                                </div>
                                <a 
                                    href={sub.loginUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="w-full bg-[#1E3A8A] hover:bg-blue-800 text-white py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center space-x-2 transition-all shadow-xl hover:scale-[1.02]"
                                >
                                    <span>Login to Portal</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    ))}

                    {books.map((book) => (
                    <div key={book.id} className="glass-card p-4 rounded-[2rem] flex space-x-4 hover:bg-white transition-all border border-slate-200 dark:border-white/10 group shadow-lg">
                        <img src={book.coverUrl} alt={book.title} className="w-20 h-28 object-cover rounded-xl shadow-md group-hover:scale-105 transition-transform" />
                        <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
                            <div>
                                <h3 className="font-black text-sm text-[#1E3A8A] dark:text-white line-clamp-1 uppercase mb-1">{book.title}</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase truncate">{book.author}</p>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase mb-1 tracking-widest">
                                        <span>Reading</span>
                                        <span>32%</span>
                                    </div>
                                    <div className="w-full h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[32%]"></div></div>
                                </div>
                                <button className="w-full bg-slate-800 dark:bg-white text-white dark:text-black py-2 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center justify-center space-x-1.5 shadow-sm">
                                    <BookOpen className="w-3 h-3" />
                                    <span>Open Book</span>
                                </button>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
            )}
        </div>
      )}

      {activeTab === 'PROVIDERS' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-right-4 duration-300">
             {partners.map((p) => {
                 const Icon = p.icon;
                 const activeSub = getSubForPartner(p.id);
                 const brandColorClass = p.color === 'blue' ? 'bg-blue-600' : p.color === 'red' ? 'bg-[#E53935]' : 'bg-[#2E7D32]';

                 return (
                    <div key={p.id} className="glass-card p-8 rounded-[3rem] border border-slate-100 dark:border-white/10 flex flex-col items-center text-center group hover:-translate-y-2 transition-all shadow-xl">
                        <div className={`w-20 h-20 rounded-[1.75rem] ${brandColorClass} flex items-center justify-center text-white mb-8 shadow-2xl relative ring-8 ring-white/10`}><Icon className="w-10 h-10" /></div>
                        <h3 className="text-xl font-black text-[#1E3A8A] dark:text-white mb-4 tracking-tight uppercase">{p.name}</h3>
                        <p className="text-xs text-slate-400 dark:text-white/40 mb-10 font-bold leading-relaxed uppercase tracking-wide">Vast academic archives and worldwide digital reading resources.</p>
                        
                        <div className="mt-auto w-full">
                            {activeSub ? (
                                <button onClick={() => setActiveTab('SHELF')} className="w-full py-4 rounded-2xl bg-emerald-50 text-emerald-700 font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 border-2 border-emerald-100">
                                    <CheckCircle className="w-4 h-4" />
                                    <span>Active Plan</span>
                                </button>
                            ) : (
                                <button onClick={() => handleBuyClick(p)} className="w-full py-5 rounded-2xl bg-[#FBC02D] hover:bg-yellow-400 text-black font-black text-xs uppercase tracking-widest shadow-xl transition-all hover:scale-[1.03] active:scale-95">
                                    Get Premium Pass
                                </button>
                            )}
                        </div>
                    </div>
                 );
             })}
          </div>
      )}

      {purchaseModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-300">
              <div className="glass-card w-full max-w-4xl p-0 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden bg-white/95 dark:bg-[#0f172a]/95 flex flex-col md:flex-row min-h-[500px]">
                  <button onClick={resetAndClose} className="absolute top-6 right-6 text-slate-400 hover:text-red-500 transition-colors z-30 active:scale-90"><X className="w-8 h-8"/></button>
                  
                  {/* Summary Sidebar (Matches Checkout.tsx) */}
                  <div className="w-full md:w-80 bg-slate-50 dark:bg-black/20 p-8 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-8">Access Summary</h3>
                      <div className="flex gap-4 p-4 bg-white dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm mb-8">
                          <div className="w-12 h-12 rounded-xl bg-[#1E3A8A] flex items-center justify-center text-white shrink-0"><School className="w-6 h-6" /></div>
                          <div>
                              <h4 className="text-[11px] font-black text-slate-800 dark:text-white uppercase leading-none">{purchaseModal.name}</h4>
                              <p className="text-[9px] font-bold text-slate-400 uppercase mt-1.5">{selectedDuration} Months Premium</p>
                          </div>
                      </div>
                      
                      <div className="space-y-3 pt-6 border-t border-dashed border-slate-200 dark:border-white/10">
                          <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-400 px-1">
                              <span>Service Fee</span>
                              <span className="text-slate-700 dark:text-white">{purchaseModal.basePrice.toLocaleString()} Ks</span>
                          </div>
                          <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-emerald-500 px-1">
                              <span>Plan Duration</span>
                              <span>x{selectedDuration === 12 ? '1.7' : selectedDuration === 9 ? '1.4' : '1.0'}</span>
                          </div>
                          <div className="flex justify-between items-center pt-8 mt-4 border-t border-slate-200 dark:border-white/10">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</span>
                              <span className="text-3xl font-black text-[#E53935] dark:text-white tracking-tighter">{calculatePrice(purchaseModal.basePrice, selectedDuration).toLocaleString()} Ks</span>
                          </div>
                      </div>
                  </div>

                  {/* Main Flow (Matches Checkout.tsx Content) */}
                  <div className="flex-1 p-8 md:p-12 relative flex flex-col">
                      {/* Step Progress Bar */}
                      <div className="flex items-center mb-10 max-w-sm mx-auto w-full">
                        <div className="flex flex-col items-center flex-1">
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 text-[10px] font-black border-2 transition-all ${checkoutStep === 'PLAN' ? 'bg-[#FBC02D] border-[#FBC02D] text-black shadow-lg shadow-[#FBC02D]/20' : 'bg-emerald-500 border-emerald-500 text-white'}`}>1</div>
                            <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Plan</span>
                        </div>
                        <div className="w-8 h-0.5 bg-slate-100 dark:bg-white/5 mx-2 relative top-[-14px]">
                            <div className={`absolute inset-0 bg-[#FBC02D] transition-all duration-700 ${checkoutStep !== 'PLAN' ? 'w-full' : 'w-0'}`}></div>
                        </div>
                        <div className="flex flex-col items-center flex-1">
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 text-[10px] font-black border-2 transition-all ${checkoutStep === 'ACCOUNT_INFO' ? 'bg-[#FBC02D] border-[#FBC02D] text-black shadow-lg shadow-[#FBC02D]/20' : (checkoutStep === 'PAYMENT' || checkoutStep === 'PROCESS' || checkoutStep === 'SUCCESS') ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-100 text-slate-300'}`}>2</div>
                            <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Account</span>
                        </div>
                        <div className="w-8 h-0.5 bg-slate-100 dark:bg-white/5 mx-2 relative top-[-14px]">
                            <div className={`absolute inset-0 bg-[#FBC02D] transition-all duration-700 ${(checkoutStep === 'PAYMENT' || checkoutStep === 'PROCESS' || checkoutStep === 'SUCCESS') ? 'w-full' : 'w-0'}`}></div>
                        </div>
                        <div className="flex flex-col items-center flex-1">
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 text-[10px] font-black border-2 transition-all ${checkoutStep === 'PAYMENT' ? 'bg-[#FBC02D] border-[#FBC02D] text-black shadow-lg' : checkoutStep === 'PROCESS' || checkoutStep === 'SUCCESS' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-100 text-slate-300'}`}>3</div>
                            <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Pay</span>
                        </div>
                      </div>

                      <div className="flex-1">
                          {checkoutStep === 'PLAN' && (
                            <div className="animate-in slide-in-from-right-6 duration-500">
                                <h3 className="text-2xl font-black text-[#1E3A8A] dark:text-white tracking-tight uppercase mb-8">Access Period</h3>
                                <div className="grid grid-cols-3 gap-4 mb-10">
                                    {([6, 9, 12] as const).map(dur => (
                                        <button 
                                            key={dur} 
                                            onClick={() => setSelectedDuration(dur)}
                                            className={`flex flex-col items-center justify-center p-6 rounded-[1.75rem] border-2 transition-all relative overflow-hidden group active:scale-95 ${selectedDuration === dur ? 'bg-blue-50 dark:bg-blue-900/40 border-[#1E3A8A] dark:border-blue-400 shadow-xl scale-105' : 'bg-slate-50 dark:bg-white/5 border-transparent opacity-60 hover:opacity-100'}`}
                                        >
                                            <Clock className={`w-5 h-5 mb-3 ${selectedDuration === dur ? 'text-[#1E3A8A] dark:text-blue-400' : 'text-slate-300'}`} />
                                            <span className={`text-xl font-black ${selectedDuration === dur ? 'text-[#1E3A8A] dark:text-white' : 'text-slate-400'}`}>{dur}M</span>
                                            {dur === 12 && <div className="absolute top-2 right-[-20px] bg-[#FBC02D] text-[7px] font-black px-6 py-1 rotate-45 text-black shadow-md">BEST</div>}
                                        </button>
                                    ))}
                                </div>
                                <button onClick={() => setCheckoutStep('ACCOUNT_INFO')} className="w-full py-5 rounded-2xl bg-[#1E3A8A] text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl hover:bg-blue-800 transition-all flex items-center justify-center group active:scale-95">
                                    Continue <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                          )}

                          {checkoutStep === 'ACCOUNT_INFO' && (
                            <div className="animate-in slide-in-from-right-6 duration-500">
                                <h3 className="text-2xl font-black text-[#1E3A8A] dark:text-white tracking-tight uppercase mb-8">Account Info</h3>
                                <div className="space-y-6 mb-10">
                                    <div>
                                        <label className={`text-[9px] font-black uppercase mb-2 block tracking-widest ml-1 ${errors.fullName ? 'text-red-500' : 'text-slate-400'}`}>Full Name</label>
                                        <input type="text" value={accountInfo.fullName} onChange={(e) => setAccountInfo({...accountInfo, fullName: e.target.value})} className="w-full bg-slate-100 dark:bg-black/40 border-2 border-transparent rounded-xl px-5 py-4 font-black text-xs focus:border-[#FBC02D] focus:bg-white outline-none dark:text-white transition-all" placeholder="e.g. Thidar Aye" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className={`text-[9px] font-black uppercase mb-2 block tracking-widest ml-1 ${errors.email ? 'text-red-500' : 'text-slate-400'}`}>Email</label>
                                            <input type="email" value={accountInfo.email} onChange={(e) => setAccountInfo({...accountInfo, email: e.target.value})} className="w-full bg-slate-100 dark:bg-black/40 border-2 border-transparent rounded-xl px-5 py-4 font-black text-xs focus:border-[#FBC02D] focus:bg-white outline-none dark:text-white transition-all" placeholder="name@example.com" />
                                        </div>
                                        <div>
                                            <label className={`text-[9px] font-black uppercase mb-2 block tracking-widest ml-1 ${errors.phone ? 'text-red-500' : 'text-slate-400'}`}>Phone</label>
                                            <input type="tel" value={accountInfo.phone} onChange={(e) => setAccountInfo({...accountInfo, phone: e.target.value})} className="w-full bg-slate-100 dark:bg-black/40 border-2 border-transparent rounded-xl px-5 py-4 font-black text-xs focus:border-[#FBC02D] focus:bg-white outline-none dark:text-white transition-all" placeholder="09xxxxxxxxx" />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={() => setCheckoutStep('PLAN')} className="flex-1 py-4 rounded-xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-400">Back</button>
                                    <button onClick={handleContinueToPayment} className="flex-[2] py-4 rounded-xl bg-[#1E3A8A] text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-xl hover:bg-blue-800 transition-all flex items-center justify-center group active:scale-95">
                                        Payment Method <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                          )}

                          {checkoutStep === 'PAYMENT' && (
                            <div className="animate-in slide-in-from-right-6 duration-500">
                                <h3 className="text-2xl font-black text-[#1E3A8A] dark:text-white tracking-tight uppercase mb-8">Choose Wallet</h3>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <button onClick={() => setSelectedPayment(PaymentMethod.KPAY)} className={`flex items-center p-4 rounded-2xl border-2 transition-all active:scale-95 ${selectedPayment === PaymentMethod.KPAY ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-600/20' : 'bg-slate-100 dark:bg-white/5 border-transparent text-slate-400'}`}>
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-600 font-black mr-3 shadow-inner text-xs">KBZ</div>
                                        <div className="text-left"><span className="block font-black text-[11px] uppercase">KBZPay</span></div>
                                    </button>
                                    <button onClick={() => setSelectedPayment(PaymentMethod.AYAPAY)} className={`flex items-center p-4 rounded-2xl border-2 transition-all active:scale-95 ${selectedPayment === PaymentMethod.AYAPAY ? 'bg-[#D50000] text-white border-[#D50000] shadow-xl shadow-red-600/20' : 'bg-slate-100 dark:bg-white/5 border-transparent text-slate-400'}`}>
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#D50000] font-black mr-3 shadow-inner text-xs">AYA</div>
                                        <div className="text-left"><span className="block font-black text-[11px] uppercase">AYA Pay</span></div>
                                    </button>
                                </div>

                                <div className="bg-slate-100 dark:bg-black/30 p-8 rounded-3xl mb-8 flex flex-col items-center border border-slate-200 dark:border-white/10 shadow-inner">
                                    <div className="bg-white p-4 rounded-2xl shadow-xl mb-6 transform hover:scale-105 transition-transform duration-500">
                                        <QrCode className={`w-32 h-32 ${selectedPayment === PaymentMethod.KPAY ? 'text-blue-600' : 'text-[#D50000]'}`} />
                                    </div>
                                    <div className="w-full max-w-xs text-center">
                                        <label className="text-[8px] font-black text-slate-400 uppercase mb-3 block tracking-widest">Enter Wallet Phone</label>
                                        <input 
                                            type="tel"
                                            value={phoneNumber} 
                                            onChange={(e) => setPhoneNumber(e.target.value)} 
                                            placeholder="09xxxxxxxxx" 
                                            className="w-full bg-white dark:bg-black/20 border-2 border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-center font-black text-lg focus:border-[#FBC02D] outline-none shadow-md dark:text-white tracking-widest" 
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button onClick={() => setCheckoutStep('ACCOUNT_INFO')} className="flex-1 py-4 rounded-xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-400">Back</button>
                                    <button 
                                        onClick={handleConfirmPurchase} 
                                        disabled={!phoneNumber || phoneNumber.length < 7} 
                                        className="flex-[2] py-4 rounded-xl bg-[#E53935] text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl hover:bg-red-700 disabled:opacity-20 transition-all active:scale-95"
                                    >
                                        Finalize Payment
                                    </button>
                                </div>
                            </div>
                          )}

                          {checkoutStep === 'PROCESS' && (
                            <div className="flex flex-col items-center justify-center h-full animate-in zoom-in-95 duration-500">
                                 <div className="relative w-16 h-16 mb-8">
                                    <div className="absolute inset-0 border-4 border-slate-100 dark:border-white/5 rounded-full"></div>
                                    <div className="absolute inset-0 border-4 border-t-[#FBC02D] rounded-full animate-spin"></div>
                                 </div>
                                 <h3 className="text-xl font-black text-[#1E3A8A] dark:text-white uppercase tracking-[0.2em] text-center">Authenticating</h3>
                                 <p className="text-slate-400 font-bold mt-3 uppercase text-[8px] tracking-widest animate-pulse">Encrypted Tunnel Active...</p>
                            </div>
                          )}

                          {checkoutStep === 'SUCCESS' && (
                            <div className="flex flex-col items-center justify-center h-full animate-in fade-in zoom-in duration-700 text-center">
                                <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/20">
                                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                                </div>
                                <h3 className="text-2xl font-black text-[#1E3A8A] dark:text-white mb-4 uppercase tracking-tighter">Activated!</h3>
                                <p className="text-[11px] text-slate-500 dark:text-white/60 mb-10 font-bold leading-relaxed uppercase tracking-widest px-6">
                                    Your {purchaseModal.name} credentials are now available in your shelf.
                                </p>
                                <button 
                                    onClick={() => { setActiveTab('SHELF'); resetAndClose(); }}
                                    className="w-full py-5 rounded-2xl bg-[#1E3A8A] text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl hover:bg-blue-800 transition-all flex items-center justify-center active:scale-95"
                                >
                                    Go to My Shelf <ArrowRight className="w-4 h-4 ml-2" />
                                </button>
                            </div>
                          )}
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default ELibrary;