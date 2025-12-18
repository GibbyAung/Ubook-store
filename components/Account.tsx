import React, { useState, useEffect, useRef } from 'react';
import { User, Order, Subscription, BookFormat } from '../types';
import { User as UserIcon, Mail, Calendar, LogOut, Package, CreditCard, Clock, ChevronRight, Lock, Award, ShieldCheck, Truck, MapPin, CheckCircle, X, Edit2, Save, Sparkles, Camera, Upload, Trash2 } from 'lucide-react';

interface AccountProps {
  user: User | null;
  orders: Order[];
  subscriptions: Subscription[];
  onLogin: (name: string, email: string) => void;
  onLogout: () => void;
  onUpdateUser: (name: string, email: string, avatarUrl?: string) => void;
}

const Account: React.FC<AccountProps> = ({ user, orders, subscriptions, onLogin, onLogout, onUpdateUser }) => {
  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [activeTab, setActiveTab] = useState<'PROFILE' | 'ORDERS' | 'SUBSCRIPTIONS'>('PROFILE');
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);

  // Profile Editing State
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editAvatar, setEditAvatar] = useState<string | undefined>(undefined);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  useEffect(() => {
    if (user) {
        setEditName(user.name);
        setEditEmail(user.email);
        setEditAvatar(user.avatarUrl);
    }
  }, [user]);

  const handleSaveProfile = () => {
      if (editName && editEmail) {
          onUpdateUser(editName, editEmail, editAvatar);
          setIsEditing(false);
      }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setIsCameraOpen(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setEditAvatar(dataUrl);
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    setIsCameraOpen(false);
  };

  // Tracking logic
  const getTrackingSteps = (order: Order) => {
      const orderDateStr = order.date;
      const hasPhysical = order.items.some(i => i.format === BookFormat.PRINT);
      
      if (!hasPhysical) {
          return {
              currentStep: 5,
              steps: [
                  { id: 1, label: 'Order Placed', date: orderDateStr, icon: Package },
                  { id: 2, label: 'Payment Confirmed', date: orderDateStr, icon: CreditCard },
                  { id: 3, label: 'Digital Delivery', date: orderDateStr, icon: Sparkles },
                  { id: 4, label: 'Added to Library', date: orderDateStr, icon: CheckCircle },
                  { id: 5, label: 'Completed', date: orderDateStr, icon: CheckCircle },
              ]
          };
      }

      const orderDate = new Date(orderDateStr);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - orderDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      let currentStep = 1;
      if (diffDays > 1) currentStep = 2;
      if (diffDays > 3) currentStep = 3;
      if (diffDays > 5) currentStep = 4;
      if (diffDays > 5) currentStep = 5;

      return {
          currentStep,
          steps: [
              { id: 1, label: 'Order Placed', date: orderDateStr, icon: Package },
              { id: 2, label: 'Processing', date: diffDays > 0 ? new Date(orderDate.getTime() + 86400000).toLocaleDateString() : 'Pending', icon: Clock },
              { id: 3, label: 'Shipped', date: diffDays > 1 ? new Date(orderDate.getTime() + 172800000).toLocaleDateString() : 'Pending', icon: Truck },
              { id: 4, label: 'Out for Delivery', date: diffDays > 3 ? new Date(orderDate.getTime() + 259200000).toLocaleDateString() : 'Estimated', icon: MapPin },
              { id: 5, label: 'Delivered', date: diffDays > 4 ? new Date(orderDate.getTime() + 432000000).toLocaleDateString() : 'Estimated', icon: CheckCircle },
          ]
      };
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="glass-card rounded-2xl p-8 border border-slate-200 dark:border-white/10 text-center relative overflow-hidden">
             <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-[#2E7D32]/10 dark:bg-green-500/30 rounded-full blur-2xl"></div>
             
             <div className="relative z-10">
                <div className="w-16 h-16 bg-[#2E7D32]/10 dark:bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Lock className="w-8 h-8 text-[#2E7D32] dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2 text-[#1E3A8A] dark:text-white">
                    {isRegistering ? 'Join U Book Store' : 'Welcome Back'}
                </h2>
                <p className="text-[#333333] dark:text-white/60 mb-8">
                    {isRegistering ? 'Create an account to manage your library.' : 'Sign in to access your library and order history.'}
                </p>

                <div className="space-y-4 text-left">
                    <div>
                        <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase ml-1 mb-1 block">Full Name</label>
                        <input 
                            type="text" 
                            className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-[#FBC02D] focus:outline-none transition-colors placeholder:text-slate-400"
                            placeholder="e.g. Thidar Aye"
                            value={loginName}
                            onChange={(e) => setLoginName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase ml-1 mb-1 block">Email Address</label>
                        <input 
                            type="email" 
                            className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-[#FBC02D] focus:outline-none transition-colors placeholder:text-slate-400"
                            placeholder="name@example.com"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                        />
                    </div>
                    <button 
                        onClick={() => {
                            if(loginName && loginEmail) onLogin(loginName, loginEmail);
                        }}
                        disabled={!loginName || !loginEmail}
                        className="w-full py-3 rounded-xl bg-[#FBC02D] hover:bg-yellow-400 text-black font-bold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                    >
                        {isRegistering ? 'Create Account' : 'Sign In'}
                    </button>
                    
                    <div className="mt-6 text-center text-sm pt-4 border-t border-slate-200 dark:border-white/10">
                        <span className="text-slate-500 dark:text-white/50">
                            {isRegistering ? 'Already have an account?' : "Don't have an account?"}
                        </span>
                        <button 
                            onClick={() => setIsRegistering(!isRegistering)}
                            className="ml-2 font-bold text-[#1E3A8A] dark:text-blue-400 hover:underline"
                        >
                            {isRegistering ? 'Sign In' : 'Register'}
                        </button>
                    </div>
                </div>
             </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-4 lg:col-span-3 space-y-6">
            <div className="glass-card rounded-2xl p-6 text-center border border-slate-200 dark:border-white/10">
                <div className="w-24 h-24 rounded-full p-1 border-2 border-[#FBC02D] mx-auto mb-4 relative group">
                    <img 
                        src={user.avatarUrl || `https://ui-avatars.com/api/?name=${user.name}&background=FBC02D&color=000`} 
                        alt={user.name} 
                        className="w-full h-full rounded-full object-cover"
                        onError={(e) => { e.currentTarget.src = `https://ui-avatars.com/api/?name=${user.name}&background=FBC02D&color=000`; e.currentTarget.onerror = null; }}
                    />
                </div>
                <h2 className="text-xl font-bold text-[#1E3A8A] dark:text-white mb-1">{user.name}</h2>
                <p className="text-xs text-slate-500 dark:text-white/50 mb-4">{user.email}</p>
                <div className="inline-block px-3 py-1 bg-[#2E7D32]/10 text-[#2E7D32] dark:text-green-400 text-xs font-bold rounded-full border border-[#2E7D32]/20">
                    Member {user.memberId}
                </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 p-2">
                <button 
                    onClick={() => setActiveTab('PROFILE')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-colors ${activeTab === 'PROFILE' ? 'bg-[#FBC02D] text-black font-bold' : 'text-slate-600 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                >
                    <UserIcon className="w-5 h-5" />
                    <span>My Profile</span>
                </button>
                <button 
                    onClick={() => setActiveTab('ORDERS')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-colors ${activeTab === 'ORDERS' ? 'bg-[#FBC02D] text-black font-bold' : 'text-slate-600 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                >
                    <Package className="w-5 h-5" />
                    <span>Order History</span>
                </button>
                <button 
                    onClick={() => setActiveTab('SUBSCRIPTIONS')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-colors ${activeTab === 'SUBSCRIPTIONS' ? 'bg-[#FBC02D] text-black font-bold' : 'text-slate-600 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                >
                    <Award className="w-5 h-5" />
                    <span>Subscriptions</span>
                </button>
                <div className="h-px bg-slate-200 dark:bg-white/10 my-2"></div>
                <button 
                    onClick={onLogout}
                    className="w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 text-[#E53935] border border-transparent hover:border-[#E53935] hover:bg-red-50 dark:hover:bg-red-900/10 transition-all font-medium"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                </button>
            </div>
        </div>

        {/* Content */}
        <div className="md:col-span-8 lg:col-span-9">
            {activeTab === 'PROFILE' && (
                <div className="glass-card rounded-2xl p-8 border border-slate-200 dark:border-white/10 animate-in fade-in slide-in-from-right-4">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-[#1E3A8A] dark:text-white flex items-center">
                            <ShieldCheck className="w-6 h-6 mr-2 text-[#FBC02D]" />
                            Personal Information
                        </h3>
                        {!isEditing && (
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="text-sm font-bold text-[#1E3A8A] dark:text-blue-400 hover:underline flex items-center"
                            >
                                <Edit2 className="w-4 h-4 mr-1" /> Edit Profile
                            </button>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row gap-10">
                        <div className="flex flex-col items-center space-y-4">
                            <div className="relative group w-32 h-32">
                                <img 
                                    src={editAvatar || `https://ui-avatars.com/api/?name=${editName}&background=FBC02D&color=000`} 
                                    className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-white/10 shadow-xl"
                                    alt="Profile"
                                />
                                {isEditing && (
                                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="flex space-x-2">
                                            <button onClick={startCamera} className="p-2 bg-white/20 hover:bg-white/40 rounded-full text-white" title="Take photo"><Camera className="w-5 h-5" /></button>
                                            <button onClick={() => fileInputRef.current?.click()} className="p-2 bg-white/20 hover:bg-white/40 rounded-full text-white" title="Upload image"><Upload className="w-5 h-5" /></button>
                                            {editAvatar && <button onClick={() => setEditAvatar(undefined)} className="p-2 bg-red-500/40 hover:bg-red-500/60 rounded-full text-white" title="Remove image"><Trash2 className="w-5 h-5" /></button>}
                                        </div>
                                    </div>
                                )}
                                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                            </div>
                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Profile Photo</p>
                        </div>

                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Full Name</label>
                                <input 
                                    type="text" 
                                    disabled={!isEditing}
                                    className={`w-full rounded-xl px-4 py-3 text-slate-900 dark:text-white transition-colors ${isEditing ? 'bg-white dark:bg-black/20 border border-slate-300 dark:border-white/10' : 'bg-transparent border-none p-0'}`}
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Email Address</label>
                                <input 
                                    type="email" 
                                    disabled={!isEditing}
                                    className={`w-full rounded-xl px-4 py-3 text-slate-900 dark:text-white transition-colors ${isEditing ? 'bg-white dark:bg-black/20 border border-slate-300 dark:border-white/10' : 'bg-transparent border-none p-0'}`}
                                    value={editEmail}
                                    onChange={(e) => setEditEmail(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Member ID</label>
                                <div className="px-4 py-3 text-slate-700 dark:text-white/70 font-mono bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/5">
                                    {user.memberId}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Join Date</label>
                                <div className="px-4 py-3 text-slate-700 dark:text-white/70 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/5">
                                    {user.joinDate}
                                </div>
                            </div>
                        </div>
                    </div>

                    {isEditing && (
                        <div className="mt-8 flex justify-end space-x-3">
                            <button 
                                onClick={() => setIsEditing(false)}
                                className="px-6 py-2 rounded-xl text-slate-600 dark:text-white font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleSaveProfile}
                                className="px-6 py-2 rounded-xl bg-[#FBC02D] text-black font-bold hover:bg-yellow-400 transition-colors shadow-md flex items-center"
                            >
                                <Save className="w-4 h-4 mr-2" /> Save Changes
                            </button>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'ORDERS' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                    <h3 className="text-xl font-bold text-[#1E3A8A] dark:text-white mb-6">Order History</h3>
                    {orders.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 dark:text-white/50">
                            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p>No orders yet.</p>
                        </div>
                    ) : (
                        orders.map(order => (
                            <div key={order.id} className="glass-card rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden group">
                                <div className="p-4 bg-slate-50/50 dark:bg-black/20 flex flex-wrap justify-between items-center gap-4 border-b border-slate-200 dark:border-white/10">
                                    <div className="flex gap-6 text-sm">
                                        <div>
                                            <span className="block text-xs text-slate-500 dark:text-white/50 uppercase">Order Placed</span>
                                            <span className="font-bold text-slate-900 dark:text-white">{order.date.split(' ')[0]}</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs text-slate-500 dark:text-white/50 uppercase">Total</span>
                                            <span className="font-bold text-[#E53935]">{order.total.toLocaleString()} Ks</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs text-slate-500 dark:text-white/50 uppercase">Payment</span>
                                            <span className="font-bold text-slate-700 dark:text-white/80">{order.paymentMethod}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-xs font-mono text-slate-400 dark:text-white/40">{order.id}</span>
                                        <button 
                                            onClick={() => setTrackingOrder(trackingOrder?.id === order.id ? null : order)}
                                            className="px-3 py-1.5 rounded-lg bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-xs font-bold hover:border-[#FBC02D] transition-colors"
                                        >
                                            {trackingOrder?.id === order.id ? 'Close' : 'Track'}
                                        </button>
                                    </div>
                                </div>
                                <div className="p-4">
                                    {order.items.map(item => (
                                        <div key={item.id} className="flex items-center space-x-4 mb-3 last:mb-0">
                                            <img src={item.coverUrl} className="w-12 h-16 object-cover rounded shadow-sm" alt={item.title} />
                                            <div>
                                                <h4 className="font-bold text-sm text-[#1E3A8A] dark:text-white line-clamp-1">{item.title}</h4>
                                                <p className="text-xs text-slate-500 dark:text-white/60">{item.format} • Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                
                                {trackingOrder?.id === order.id && (
                                    <div className="p-6 bg-slate-50 dark:bg-black/40 border-t border-slate-200 dark:border-white/10 animate-in slide-in-from-top-2">
                                        <h4 className="font-bold text-sm mb-6 flex items-center">
                                            <Truck className="w-4 h-4 mr-2 text-[#FBC02D]" />
                                            Order Status
                                        </h4>
                                        <div className="relative">
                                            {(() => {
                                                const { steps, currentStep } = getTrackingSteps(order);
                                                return (
                                                    <div className="space-y-6 relative">
                                                        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-white/10 -z-10"></div>
                                                        {steps.map((step) => {
                                                            const isCompleted = step.id <= currentStep;
                                                            const isCurrent = step.id === currentStep;
                                                            const Icon = step.icon;
                                                            return (
                                                                <div key={step.id} className={`flex items-center ${isCompleted ? 'opacity-100' : 'opacity-50'}`}>
                                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 ${isCompleted ? 'bg-[#FBC02D] border-[#FBC02D] text-black' : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-white/20'}`}>
                                                                        <Icon className="w-5 h-5" />
                                                                    </div>
                                                                    <div className="ml-4">
                                                                        <p className={`text-sm font-bold ${isCurrent ? 'text-[#1E3A8A] dark:text-white' : 'text-slate-700 dark:text-white/70'}`}>{step.label}</p>
                                                                        <p className="text-xs text-slate-500 dark:text-white/40">{step.date}</p>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                );
                                            })()}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}

            {activeTab === 'SUBSCRIPTIONS' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                    <h3 className="text-xl font-bold text-[#1E3A8A] dark:text-white mb-6">Active Subscriptions</h3>
                    {subscriptions.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 dark:text-white/50">
                            <Award className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p>No active subscriptions.</p>
                        </div>
                    ) : (
                        subscriptions.map(sub => (
                            <div key={sub.id} className="glass-card rounded-2xl p-6 border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div>
                                    <h4 className="font-bold text-lg text-[#1E3A8A] dark:text-white">{sub.partnerName}</h4>
                                    <p className="text-sm text-slate-600 dark:text-white/60">{sub.planName}</p>
                                    <div className="flex items-center mt-2 text-xs font-mono text-slate-500 dark:text-white/50">
                                        <Calendar className="w-3 h-3 mr-1" />
                                        Expires: {sub.expiryDate}
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="px-3 py-1 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 text-xs font-bold rounded-full">
                                        {sub.status}
                                    </div>
                                    <button className="text-sm font-bold text-slate-500 hover:text-red-500 transition-colors">
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
      </div>

      {isCameraOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 animate-in fade-in duration-300">
              <div className="glass-card w-full max-w-lg p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-white/20 shadow-2xl relative">
                  <button onClick={stopCamera} className="absolute top-8 right-8 text-slate-400 hover:text-red-500 transition-colors"><X className="w-7 h-7"/></button>
                  <h3 className="text-2xl font-black text-[#1E3A8A] dark:text-white text-center mb-6 uppercase tracking-tight">Capture Profile Photo</h3>
                  
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-black mb-8 shadow-inner border border-white/10">
                      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                      <canvas ref={canvasRef} className="hidden" />
                  </div>

                  <div className="flex gap-4">
                      <button onClick={stopCamera} className="flex-1 py-4 rounded-xl border border-slate-200 dark:border-white/10 text-slate-500 font-bold hover:bg-slate-50 transition-all uppercase text-[10px] tracking-widest">Cancel</button>
                      <button onClick={capturePhoto} className="flex-1 py-4 rounded-xl bg-[#FBC02D] hover:bg-yellow-400 text-black font-black uppercase text-[10px] tracking-widest transition-all shadow-xl flex items-center justify-center space-x-2 group">
                          <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          <span>Snap Photo</span>
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Account;