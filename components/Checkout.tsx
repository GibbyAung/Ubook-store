import React, { useState, useEffect } from 'react';
import { PaymentMethod, CartItem, BookFormat, ShippingInfo } from '../types';
import { ArrowLeft, CheckCircle, Smartphone, QrCode, Trash2, Plus, Minus, ChevronRight, X } from 'lucide-react';
import { WELCOME_COUPON } from './WelcomeOffer';

interface CheckoutProps {
  cart: CartItem[];
  total: number;
  onBack: () => void;
  onComplete: (method: PaymentMethod, shippingInfo: ShippingInfo) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, total, onBack, onComplete, onUpdateQuantity, onRemoveItem }) => {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(PaymentMethod.KPAY);
  const [step, setStep] = useState<'SHIPPING' | 'PAYMENT' | 'PROCESS' | 'SUCCESS'>('SHIPPING');
  const [paymentPhone, setPaymentPhone] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Yangon'
  });

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const offerExpiry = localStorage.getItem('ubook_offer_expiry');
    if (offerExpiry && parseInt(offerExpiry) > Date.now()) {
        setAppliedCoupon(WELCOME_COUPON);
        setDiscountAmount(Math.floor(total * 0.15));
    }
  }, [total]);

  const hasPhysicalItems = cart.some(item => item.format === BookFormat.PRINT);

  const validateShipping = () => {
    const newErrors: Record<string, boolean> = {};
    if (!shippingInfo.fullName) newErrors.fullName = true;
    if (!shippingInfo.email) newErrors.email = true;
    if (!shippingInfo.phone) newErrors.phone = true;
    if (hasPhysicalItems && !shippingInfo.address) newErrors.address = true;
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinueToPayment = () => {
    if (validateShipping()) {
      setStep('PAYMENT');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePay = () => {
    setStep('PROCESS');
    setTimeout(() => {
      setStep('SUCCESS');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  const finalTotal = total - discountAmount;

  if (step === 'SUCCESS') {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-20 animate-in fade-in zoom-in duration-700 max-w-xl mx-auto text-center px-6">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center mb-8 sm:10 shadow-2xl shadow-emerald-500/20">
          <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-500" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A8A] dark:text-white mb-4 sm:6 uppercase tracking-tighter">Order Placed!</h2>
        <p className="text-sm sm:text-base text-slate-500 dark:text-white/60 mb-10 sm:12 font-bold leading-relaxed uppercase tracking-widest">
          Your journey begins now. Digital items are unlocked and ready in your library.
        </p>
        <button 
          onClick={() => onComplete(selectedPayment, shippingInfo)}
          className="w-full py-5 sm:py-6 rounded-3xl bg-[#1E3A8A] text-white font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs shadow-2xl hover:bg-blue-800 transition-all flex items-center justify-center active:scale-95"
        >
          Go to My Library <ChevronRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-1 sm:px-0">
      <button onClick={onBack} className="flex items-center text-slate-400 hover:text-[#1E3A8A] dark:hover:text-white mb-8 sm:10 transition-colors font-black uppercase text-[9px] sm:text-[10px] tracking-[0.3em] active:scale-95">
        <ArrowLeft className="w-4 h-4 mr-3" />
        Back to Gallery
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16">
        {/* Sidebar Summary */}
        <div className="lg:col-span-4 lg:order-2">
          <div className="glass-card rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 border border-[#FBC02D]/10 bg-white/60 dark:bg-slate-900/60 sticky top-24 sm:top-28 shadow-2xl">
            <h2 className="text-base sm:text-lg font-black mb-6 sm:8 border-b border-slate-100 dark:border-white/5 pb-4 sm:5 text-[#1E3A8A] dark:text-white uppercase tracking-widest flex justify-between items-center">
                Summary
                <span className="bg-slate-100 dark:bg-white/5 px-3 py-1 rounded-full text-[10px] text-slate-400">{cart.length}</span>
            </h2>
            
            <div className="space-y-4 max-h-[250px] sm:max-h-[300px] overflow-y-auto mb-8 sm:10 pr-1 scrollbar-hide">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 sm:gap-5 p-3 sm:p-4 bg-white dark:bg-black/20 rounded-[1.25rem] sm:rounded-[1.5rem] border border-slate-50 dark:border-white/5 shadow-sm">
                  <div className="w-14 h-18 sm:w-16 sm:h-20 flex-shrink-0 rounded-xl overflow-hidden shadow-md">
                    <img src={item.coverUrl} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                           <h4 className="font-black text-slate-800 dark:text-white text-[10px] sm:text-[11px] uppercase tracking-tight line-clamp-1">{item.title}</h4>
                           <button onClick={() => onRemoveItem(item.id)} className="text-slate-200 hover:text-red-500 transition-colors flex-shrink-0 active:scale-90"><X className="w-4 h-4" /></button>
                      </div>
                      <div className="flex justify-between items-end">
                          <div className="flex items-center space-x-2 sm:space-x-3 bg-slate-50 dark:bg-white/5 px-2 py-1 rounded-xl">
                              <button onClick={() => onUpdateQuantity(item.id, -1)} className="text-slate-400 disabled:opacity-10 active:scale-90" disabled={item.quantity <= 1}><Minus className="w-3 h-3" /></button>
                              <span className="text-[10px] font-black w-3 sm:w-4 text-center">{item.quantity}</span>
                              <button onClick={() => onUpdateQuantity(item.id, 1)} className="text-slate-400 active:scale-90"><Plus className="w-3 h-3" /></button>
                          </div>
                          <p className="font-black text-[11px] sm:text-xs text-[#E53935] tracking-tighter">{(item.price * item.quantity).toLocaleString()} Ks</p>
                      </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-dashed border-slate-200 dark:border-white/10 pt-6 sm:8 space-y-3 sm:y-4">
              <div className="flex justify-between text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-1">
                  <span>Subtotal</span>
                  <span className="text-slate-600 dark:text-white">{total.toLocaleString()} Ks</span>
              </div>
              {discountAmount > 0 && (
                  <div className="flex justify-between text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 px-1">
                      <span>Welcome 15%</span>
                      <span>-{discountAmount.toLocaleString()} Ks</span>
                  </div>
              )}
              <div className="flex justify-between items-center pt-6 sm:8 border-t border-slate-100 dark:border-white/5 mt-4 px-1">
                  <span className="text-xs sm:text-sm font-black text-slate-400 uppercase tracking-[0.3em]">Total</span>
                  <span className="text-2xl sm:text-4xl font-black text-[#E53935] tracking-tighter">{finalTotal.toLocaleString()} Ks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Flow */}
        <div className="lg:col-span-8 lg:order-1">
          <div className="glass-card rounded-[2rem] md:rounded-[3.5rem] p-6 sm:p-10 md:p-16 border border-[#FBC02D]/10 shadow-2xl bg-white/80 dark:bg-slate-900/60 overflow-hidden">
             <div className="flex items-center mb-10 sm:mb-16 max-w-xs sm:max-w-sm mx-auto">
                <div className={`flex flex-col items-center flex-1`}>
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-[1rem] sm:rounded-[1.25rem] flex items-center justify-center mb-3 text-xs sm:text-sm font-black border-2 transition-all ${step === 'SHIPPING' ? 'border-[#FBC02D] bg-[#FBC02D] text-black shadow-2xl shadow-[#FBC02D]/30' : 'border-[#FBC02D]/20 bg-emerald-500 text-white'}`}>1</div>
                    <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Delivery</span>
                </div>
                <div className="w-8 sm:w-12 h-0.5 bg-slate-100 dark:bg-white/10 mx-1 sm:mx-2 relative top-[-10px] overflow-hidden">
                    <div className={`absolute inset-0 bg-[#FBC02D] transition-all duration-700 ${step !== 'SHIPPING' ? 'w-full' : 'w-0'}`}></div>
                </div>
                <div className={`flex flex-col items-center flex-1`}>
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-[1rem] sm:rounded-[1.25rem] flex items-center justify-center mb-3 text-xs sm:text-sm font-black border-2 transition-all ${step === 'PAYMENT' ? 'border-[#FBC02D] bg-[#FBC02D] text-black shadow-2xl shadow-[#FBC02D]/30' : 'border-slate-100 dark:border-white/10 text-slate-300'}`}>2</div>
                    <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Payment</span>
                </div>
             </div>

             {step === 'SHIPPING' && (
                <div className="animate-in fade-in slide-in-from-right-10 duration-700">
                    <h2 className="text-2xl sm:text-4xl font-black mb-8 sm:12 text-[#1E3A8A] dark:text-white uppercase tracking-tighter">Shipping Info</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
                        <div className="md:col-span-2">
                            <label className={`text-[9px] font-black uppercase mb-2 sm:mb-3 block tracking-widest ml-1 transition-colors ${errors.fullName ? 'text-red-500' : 'text-slate-400'}`}>Full Name</label>
                            <input type="text" value={shippingInfo.fullName} onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})} placeholder="e.g. Thidar Aye" className={`w-full bg-slate-50 dark:bg-black/40 border-2 rounded-2xl px-5 sm:px-6 py-4 sm:py-5 font-black text-xs sm:text-sm focus:border-[#FBC02D] focus:bg-white transition-all outline-none dark:text-white ${errors.fullName ? 'border-red-200' : 'border-slate-50 dark:border-white/5'}`} />
                        </div>
                        <div>
                            <label className={`text-[9px] font-black uppercase mb-2 sm:mb-3 block tracking-widest ml-1 transition-colors ${errors.email ? 'text-red-500' : 'text-slate-400'}`}>Email</label>
                            <input type="email" inputMode="email" value={shippingInfo.email} onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})} placeholder="name@example.com" className={`w-full bg-slate-50 dark:bg-black/40 border-2 rounded-2xl px-5 sm:px-6 py-4 sm:py-5 font-black text-xs sm:text-sm focus:border-[#FBC02D] focus:bg-white transition-all outline-none dark:text-white ${errors.email ? 'border-red-200' : 'border-slate-50 dark:border-white/5'}`} />
                        </div>
                        <div>
                            <label className={`text-[9px] font-black uppercase mb-2 sm:mb-3 block tracking-widest ml-1 transition-colors ${errors.phone ? 'text-red-500' : 'text-slate-400'}`}>Phone</label>
                            <input type="tel" inputMode="tel" value={shippingInfo.phone} onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})} placeholder="09xxxxxxxxx" className={`w-full bg-slate-50 dark:bg-black/40 border-2 rounded-2xl px-5 sm:px-6 py-4 sm:py-5 font-black text-xs sm:text-sm focus:border-[#FBC02D] focus:bg-white transition-all outline-none dark:text-white ${errors.phone ? 'border-red-200' : 'border-slate-50 dark:border-white/5'}`} />
                        </div>
                        {hasPhysicalItems && (
                            <div className="md:col-span-2">
                                <label className={`text-[9px] font-black uppercase mb-2 sm:mb-3 block tracking-widest ml-1 transition-colors ${errors.address ? 'text-red-500' : 'text-slate-400'}`}>Street Address</label>
                                <textarea value={shippingInfo.address} onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})} rows={3} placeholder="House number, Street, Township..." className={`w-full bg-slate-50 dark:bg-black/40 border-2 rounded-2xl px-5 sm:px-6 py-4 sm:py-5 font-black text-xs sm:text-sm focus:border-[#FBC02D] focus:bg-white transition-all outline-none dark:text-white resize-none ${errors.address ? 'border-red-200' : 'border-slate-50 dark:border-white/5'}`} />
                            </div>
                        )}
                    </div>
                    <div className="mt-10 sm:16 flex justify-end">
                        <button onClick={handleContinueToPayment} className="w-full sm:w-auto px-10 sm:px-16 py-4 sm:py-6 rounded-3xl bg-[#1E3A8A] text-white font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs shadow-2xl hover:bg-blue-800 transition-all hover:scale-105 active:scale-95 flex items-center justify-center group">
                            Next: Payment <ChevronRight className="w-4 h-4 ml-2 sm:3 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
             )}

             {step === 'PAYMENT' && (
               <div className="animate-in fade-in slide-in-from-right-10 duration-700">
                    <h2 className="text-2xl sm:text-4xl font-black mb-8 sm:12 text-[#1E3A8A] dark:text-white uppercase tracking-tighter">Choose Wallet</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-8 sm:10">
                        <button onClick={() => setSelectedPayment(PaymentMethod.KPAY)} className={`flex items-center p-5 sm:p-6 rounded-[1.75rem] sm:rounded-[2rem] border-2 transition-all active:scale-95 ${selectedPayment === PaymentMethod.KPAY ? 'bg-blue-600 text-white border-blue-600 shadow-2xl shadow-blue-600/30' : 'bg-slate-50 dark:bg-white/5 border-transparent text-slate-400'}`}>
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 font-black mr-3 sm:4 shadow-inner text-xs sm:text-sm">KBZ</div>
                            <div className="text-left">
                                <span className="block font-black text-xs sm:text-sm uppercase">KBZPay</span>
                                <span className="text-[8px] sm:text-[9px] font-bold opacity-60 uppercase tracking-widest">Mobile Wallet</span>
                            </div>
                        </button>
                        <button onClick={() => setSelectedPayment(PaymentMethod.AYAPAY)} className={`flex items-center p-5 sm:p-6 rounded-[1.75rem] sm:rounded-[2rem] border-2 transition-all active:scale-95 ${selectedPayment === PaymentMethod.AYAPAY ? 'bg-[#D50000] text-white border-[#D50000] shadow-2xl shadow-red-600/30' : 'bg-slate-50 dark:bg-white/5 border-transparent text-slate-400'}`}>
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center text-[#D50000] font-black mr-3 sm:4 shadow-inner text-xs sm:text-sm">AYA</div>
                            <div className="text-left">
                                <span className="block font-black text-xs sm:text-sm uppercase">AYA Pay</span>
                                <span className="text-[8px] sm:text-[9px] font-bold opacity-60 uppercase tracking-widest">Digital App</span>
                            </div>
                        </button>
                    </div>

                    <div className="bg-slate-50 dark:bg-black/30 p-6 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] mb-8 sm:12 flex flex-col items-center shadow-inner border border-white/5">
                        <div className="bg-white p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl mb-6 sm:10 transform hover:scale-105 transition-transform duration-500">
                             <QrCode className={`w-32 h-32 sm:w-48 sm:h-48 ${selectedPayment === PaymentMethod.KPAY ? 'text-blue-600' : 'text-[#D50000]'}`} />
                        </div>
                        <div className="w-full max-w-xs sm:max-w-sm text-center">
                             <label className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase mb-3 sm:4 block tracking-[0.2em] sm:tracking-[0.3em]">Wallet Phone Number</label>
                             <input 
                                type="tel" 
                                inputMode="tel"
                                value={paymentPhone} 
                                onChange={(e) => setPaymentPhone(e.target.value)} 
                                placeholder="09xxxxxxxxx" 
                                className="w-full bg-white dark:bg-black/20 border-2 border-slate-100 dark:border-white/10 rounded-2xl px-4 sm:px-6 py-4 sm:py-5 text-center font-black text-lg sm:text-xl focus:border-[#FBC02D] outline-none shadow-xl dark:text-white tracking-widest" 
                             />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
                        <button onClick={() => setStep('SHIPPING')} className="text-slate-400 hover:text-[#1E3A8A] font-black uppercase text-[9px] sm:text-[10px] tracking-[0.3em] transition-colors active:scale-95">Go Back</button>
                        <button 
                            onClick={handlePay} 
                            disabled={!paymentPhone || paymentPhone.length < 8} 
                            className="w-full sm:w-auto px-10 sm:px-20 py-4 sm:py-6 rounded-3xl bg-[#E53935] text-white font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs shadow-2xl hover:bg-red-700 disabled:opacity-20 transition-all active:scale-95"
                        >
                            Pay {finalTotal.toLocaleString()} Ks
                        </button>
                    </div>
               </div>
             )}

             {step === 'PROCESS' && (
                <div className="flex flex-col items-center justify-center py-24 sm:py-40 animate-in zoom-in-95 duration-500">
                     <div className="relative w-16 h-16 sm:w-24 sm:h-24 mb-8 sm:10">
                        <div className="absolute inset-0 border-4 sm:border-8 border-slate-100 dark:border-white/5 rounded-full"></div>
                        <div className="absolute inset-0 border-4 sm:border-8 border-t-[#FBC02D] rounded-full animate-spin"></div>
                     </div>
                     <h3 className="text-xl sm:text-2xl font-black text-[#1E3A8A] dark:text-white uppercase tracking-[0.2em] text-center">Verifying Payment</h3>
                     <p className="text-slate-400 font-bold mt-4 uppercase text-[9px] sm:text-[10px] tracking-widest animate-pulse">Encryption Secured...</p>
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;