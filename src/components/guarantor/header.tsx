
"use client";

import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Button } from '../ui/button';
import { usePathname } from 'next/navigation';

type HeaderProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const NAV_ITEMS = [
    { id: 'marketplace', label: 'Marketplace', href: '/marketplace' },
    { id: 'campaigns', label: 'Campaigns', href: '/campaigns' },
    { id: 'packages', label: 'Packages', href: '/packages' },
]

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDashboard = pathname.includes('/dashboard');

  const currentTab = NAV_ITEMS.find(item => pathname.startsWith(item.href))?.id || 'marketplace';

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
      scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-10 h-10">
             <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-600 rounded-xl blur opacity-40 group-hover:opacity-100 transition-opacity" />
             <div className="relative w-full h-full bg-slate-900 rounded-xl border border-white/10 flex items-center justify-center">
                <Zap className="text-white fill-primary" size={20} />
             </div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">GUARANTOR</span>
        </Link>

        {!isDashboard && (
            <div className="hidden md:flex items-center p-1.5 rounded-full bg-slate-900/50 border border-white/5 backdrop-blur-md">
            {NAV_ITEMS.map((item) => (
                <Button asChild key={item.id} variant="ghost" className={cn(
                    'px-6 py-2 rounded-full text-sm font-medium transition-all duration-300',
                     currentTab === item.id ? 'bg-white/10 text-white shadow-sm hover:bg-white/10 hover:text-white' : 'text-slate-400 hover:text-white'
                )}>
                    <Link href={item.href}>{item.label}</Link>
                </Button>
            ))}
            </div>
        )}

        <div className="flex items-center gap-2">
           <div className="hidden md:flex items-center gap-2 text-sm font-medium">
             <Button variant="ghost" asChild><Link href="/dashboard">Client Dashboard</Link></Button>
             <Button variant="ghost" asChild><Link href="/influencer/dashboard">Influencer Hub</Link></Button>
           </div>
           <Button asChild><Link href="/signup">Sign Up</Link></Button>
        </div>
      </div>
    </header>
  );
}
