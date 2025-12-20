"use client";

import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type HeaderProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
      scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab('marketplace')}>
          <div className="relative w-10 h-10">
             <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-600 rounded-xl blur opacity-40 group-hover:opacity-100 transition-opacity" />
             <div className="relative w-full h-full bg-slate-900 rounded-xl border border-white/10 flex items-center justify-center">
                <Zap className="text-white fill-primary" size={20} />
             </div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">GUARANTOR</span>
        </div>

        <div className="hidden md:flex items-center p-1.5 rounded-full bg-slate-900/50 border border-white/5 backdrop-blur-md">
          {['Marketplace', 'Campaigns', 'Wallet'].map((item) => (
             <button 
              key={item}
              onClick={() => setActiveTab(item.toLowerCase())}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all duration-300',
                activeTab === item.toLowerCase() ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
           <div className="hidden md:flex items-center gap-4 text-sm font-medium">
             <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors">Client Dashboard</Link>
             <Link href="/influencer/dashboard" className="text-slate-400 hover:text-white transition-colors">Influencer Dashboard</Link>
           </div>
           <div className="w-10 h-10 rounded-full bg-gradient-to-r from-slate-700 to-slate-600 border border-white/10 ring-2 ring-black flex items-center justify-center text-xs font-bold text-white shadow-lg cursor-pointer hover:ring-primary/50 transition-all">
              JD
           </div>
        </div>
      </div>
    </header>
  );
}
