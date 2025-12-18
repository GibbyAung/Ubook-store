import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Twitter } from 'lucide-react';

const ContactUs: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
         <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-[#1E3A8A] dark:text-white mb-4">
                Get in <span className="text-[#2E7D32]">Touch</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-white/60 max-w-xl mx-auto">
                Have a question about a book, or want to partner with us? We'd love to hear from you.
            </p>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
             
             {/* Contact Info & Map */}
             <div className="space-y-8">
                 <div className="glass-card rounded-3xl p-8 border border-slate-200 dark:border-white/10">
                     <h2 className="text-2xl font-bold text-[#1E3A8A] dark:text-white mb-6">Visit Our Store</h2>
                     
                     <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-white/10 flex items-center justify-center text-[#1E3A8A] dark:text-white shrink-0">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">Yangon HQ</h3>
                                <p className="text-slate-600 dark:text-white/60 mt-1">No. 123, Pyay Road, Kamaryut Township<br/>Yangon, Myanmar</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-white/10 flex items-center justify-center text-[#1E3A8A] dark:text-white shrink-0">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">Phone</h3>
                                <p className="text-slate-600 dark:text-white/60 mt-1">+95 9 123 456 789<br/>+95 1 234 567</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-white/10 flex items-center justify-center text-[#1E3A8A] dark:text-white shrink-0">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">Email</h3>
                                <p className="text-slate-600 dark:text-white/60 mt-1">hello@ubookstore.com<br/>support@ubookstore.com</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-white/10 flex items-center justify-center text-[#1E3A8A] dark:text-white shrink-0">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">Opening Hours</h3>
                                <p className="text-slate-600 dark:text-white/60 mt-1">Mon - Sun: 9:00 AM - 8:00 PM</p>
                            </div>
                        </div>
                     </div>

                     {/* Social Links */}
                     <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/10 flex space-x-4">
                        {[Facebook, Instagram, Twitter].map((Icon, i) => (
                            <button key={i} className="p-3 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-colors">
                                <Icon className="w-5 h-5" />
                            </button>
                        ))}
                     </div>
                 </div>

                 {/* Mock Map */}
                 <div className="h-64 rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-white/10 bg-slate-200 dark:bg-slate-800 relative group">
                    <img 
                        src="https://static.maps.cimpress.io/api/v1/staticmap?center=16.825838,96.133748&zoom=14&size=800x400&maptype=roadmap&markers=color:red%7Clabel:U%7C16.825838,96.133748&key=YourMapKeyPlaceholder" 
                        alt="Map Location" 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        // Fallback image if the static map API fails or isn't real
                        onError={(e) => {
                            e.currentTarget.src = 'https://picsum.photos/800/400?grayscale';
                        }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <div className="bg-white/90 dark:bg-black/70 px-4 py-2 rounded-lg backdrop-blur text-sm font-bold text-slate-900 dark:text-white">
                             View on Google Maps
                         </div>
                    </div>
                 </div>
             </div>

             {/* Contact Form */}
             <div className="glass-card rounded-3xl p-8 border border-slate-200 dark:border-white/10 h-fit">
                 <h2 className="text-2xl font-bold text-[#1E3A8A] dark:text-white mb-6">Send us a Message</h2>
                 <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                     <div className="grid grid-cols-2 gap-4">
                         <div>
                             <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">First Name</label>
                             <input type="text" className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-[#FBC02D] outline-none transition-colors" placeholder="Thidar" />
                         </div>
                         <div>
                             <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Last Name</label>
                             <input type="text" className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-[#FBC02D] outline-none transition-colors" placeholder="Aye" />
                         </div>
                     </div>
                     
                     <div>
                         <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Email Address</label>
                         <input type="email" className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-[#FBC02D] outline-none transition-colors" placeholder="name@example.com" />
                     </div>

                     <div>
                         <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Subject</label>
                         <select className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-[#FBC02D] outline-none transition-colors">
                             <option>General Inquiry</option>
                             <option>Order Support</option>
                             <option>Partnership</option>
                             <option>Book Request</option>
                         </select>
                     </div>

                     <div>
                         <label className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase mb-2 block">Message</label>
                         <textarea rows={4} className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-[#FBC02D] outline-none transition-colors resize-none" placeholder="How can we help you today?"></textarea>
                     </div>

                     <button className="w-full py-4 rounded-xl bg-[#FBC02D] hover:bg-yellow-400 text-black font-bold shadow-lg shadow-yellow-500/20 transition-all flex items-center justify-center space-x-2">
                         <span>Send Message</span>
                         <Send className="w-4 h-4" />
                     </button>
                 </form>
             </div>
         </div>
    </div>
  );
};

export default ContactUs;