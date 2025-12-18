import React, { useState } from 'react';
import { BookOpen, Users, Globe, Award } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Hero Section */}
        <div className="glass-card rounded-3xl p-8 md:p-16 text-center border border-slate-200 dark:border-white/10 mb-12 relative overflow-hidden">
            <div className="relative z-10">
                <h1 className="text-4xl md:text-6xl font-black text-[#1E3A8A] dark:text-white mb-6">
                    Our <span className="text-[#2E7D32]">Story</span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-white/70 max-w-3xl mx-auto leading-relaxed">
                    U Book Store was born from a simple belief: <span className="font-semibold text-slate-900 dark:text-white">Knowledge should be accessible to everyone.</span> 
                    What started as a small corner shop in Yangon has grown into Myanmar's premier digital and physical reading hub.
                </p>
            </div>
            {/* Background blobs for light/dark mode */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full filter blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full filter blur-[80px] translate-x-1/2 translate-y-1/2"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
                { icon: BookOpen, label: "Books", value: "50,000+" },
                { icon: Users, label: "Members", value: "12,000+" },
                { icon: Globe, label: "Partner Libraries", value: "15+" },
                { icon: Award, label: "Years Active", value: "10" }
            ].map((stat, idx) => (
                <div key={idx} className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-white/10 text-center hover:scale-105 transition-transform">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-[#1E3A8A] dark:text-white">
                        <stat.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">{stat.value}</h3>
                    <p className="text-sm text-slate-500 dark:text-white/50 uppercase tracking-wider font-bold">{stat.label}</p>
                </div>
            ))}
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
                <h2 className="text-3xl font-bold text-[#1E3A8A] dark:text-white mb-6">Bridging the Gap Between <br/>Print & Digital</h2>
                <div className="space-y-6 text-slate-600 dark:text-white/70 leading-relaxed text-lg">
                    <p>
                        In a rapidly digitizing world, we haven't forgotten the smell of fresh paper. U Book Store uniquely integrates a vast physical inventory with a cutting-edge E-Library platform.
                    </p>
                    <p>
                        We partner with global institutions like the British Council and Oxford Owl to bring world-class educational resources to Myanmar students and lifelong learners at affordable rates.
                    </p>
                </div>
            </div>
            <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3 border-4 border-white dark:border-white/10">
                    <img src="https://picsum.photos/800/800?random=20" alt="Library Interior" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl max-w-xs border border-slate-100 dark:border-white/10">
                    <p className="font-serif italic text-slate-700 dark:text-white/80">"A room without books is like a body without a soul."</p>
                    <p className="text-xs font-bold text-slate-400 mt-2 uppercase">— Cicero</p>
                </div>
            </div>
        </div>

        {/* Team Section */}
        <div className="text-center">
            <h2 className="text-3xl font-bold text-[#1E3A8A] dark:text-white mb-10">Meet the Curators</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {[
                    { name: "U Hla Maung", role: "Founder", img: "https://ui-avatars.com/api/?name=Hla+Maung&background=0D8ABC&color=fff&size=200" },
                    { name: "Daw Ni Ni", role: "Head Librarian", img: "https://ui-avatars.com/api/?name=Ni+Ni&background=F59E0B&color=fff&size=200" },
                    { name: "Kyaw Kyaw", role: "Tech Lead", img: "https://ui-avatars.com/api/?name=Kyaw+Kyaw&background=EF4444&color=fff&size=200" }
                ].map((member, idx) => (
                    <div key={idx} className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-white/10 group hover:bg-white dark:hover:bg-white/5 transition-colors">
                        <img 
                            src={member.img} 
                            alt={member.name} 
                            className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-slate-100 dark:border-white/10 group-hover:scale-110 transition-transform" 
                        />
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
                        <p className="text-[#1E3A8A] dark:text-blue-400 font-medium">{member.role}</p>
                    </div>
                ))}
            </div>
        </div>

    </div>
  );
};

export default AboutUs;