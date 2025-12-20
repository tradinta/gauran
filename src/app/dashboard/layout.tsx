'use client';

import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Megaphone,
  Users,
  Settings,
  Bell,
  Search,
  Plus,
  Calendar,
  Zap,
  LogOut,
  MessageSquare,
  Activity,
  ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

// --- UTILS & MOCK DATA ---

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone, href: '/dashboard/campaigns', badge: 2 },
  { id: 'creators', label: 'My Creators', icon: Users, href: '/dashboard/creators' },
  { id: 'messages', label: 'Messages', icon: MessageSquare, href: '/dashboard/messages', badge: 5 },
  { id: 'analytics', label: 'Analytics', icon: Activity, href: '/dashboard/analytics' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

const UserAvatar = ({ src, size = 'md' }: { src: string; size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = { sm: 'w-6 h-6', md: 'w-8 h-8', lg: 'w-10 h-10' };
  return (
    <div className={cn(sizeClasses[size], 'rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center overflow-hidden shrink-0')}>
      <Image src={src} alt="user" width={40} height={40} className="w-full h-full object-cover" />
    </div>
  );
};

const Tooltip = ({ children, text }: { children: React.ReactNode; text: string }) => (
    <div className="group relative flex items-center">
      {children}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-max px-2 py-1 bg-slate-800 text-xs text-white rounded border border-white/10 shadow-xl z-50 animate-in fade-in slide-in-from-bottom-1 duration-200">
        {text}
        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-slate-800" />
      </div>
    </div>
  );

// --- DASHBOARD LAYOUT COMPONENT ---

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scrollableArea = document.querySelector('#dashboard-scroll-area');
    if (!scrollableArea) return;
    const scrollHandler = () => setScrolled(scrollableArea.scrollTop > 10);
    scrollableArea.addEventListener('scroll', scrollHandler);
    return () => {
      scrollableArea.removeEventListener('scroll', scrollHandler);
    };
  }, []);
  
  const getActiveTab = () => {
      if (pathname === '/dashboard') return 'overview';
      const pathSegment = pathname.split('/')[2];
      return NAV_ITEMS.find(item => item.id === pathSegment)?.id || 'overview';
  }
  
  const activeTab = getActiveTab();

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 brightness-100 contrast-150" />
      </div>

      <aside className={cn('relative z-50 flex flex-col h-screen border-r border-white/5 bg-[#020617]/95 backdrop-blur-xl transition-all duration-500', isSidebarOpen ? 'w-64' : 'w-20')}>
        <div className="h-20 flex items-center px-6 border-b border-white/5">
          <div className="flex items-center gap-3 text-white cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)] shrink-0">
              <Zap className="text-white fill-white" size={16} />
            </div>
            <span className={cn('text-xl font-black tracking-tight overflow-hidden transition-all duration-300', isSidebarOpen ? 'w-auto opacity-100' : 'w-0 opacity-0')}>
              VOOMA
            </span>
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto scrollbar-hide">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
                <Link
                key={item.id}
                href={item.href}
                className={cn('group flex items-center w-full p-3 rounded-xl transition-all duration-200 relative overflow-hidden', isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white')}
                >
                {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer" />
                )}
                <item.icon size={20} className={cn('shrink-0 transition-colors', isActive ? 'text-white' : 'group-hover:text-white')} />
                <span className={cn('ml-3 text-sm font-medium whitespace-nowrap transition-all duration-300', isSidebarOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2', !isSidebarOpen && 'hidden')}>
                    {item.label}
                </span>
                {item.badge && isSidebarOpen && (
                    <span className="ml-auto bg-indigo-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm">
                    {item.badge}
                    </span>
                )}
                </Link>
            )
        })}
        </nav>

        <div className={cn('p-4 border-t border-white/5 transition-all duration-300', isSidebarOpen ? 'opacity-100' : 'opacity-0 hidden')}>
           <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-sm shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
             <Plus size={16} /> New Campaign
           </button>
        </div>

        <div className="p-4 border-t border-white/5">
          <div className={cn('flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer', !isSidebarOpen && 'justify-center')}>
            <UserAvatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" size="md" />
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">Alex K.</p>
                <p className="text-xs text-slate-500 truncate">Marketing Lead</p>
              </div>
            )}
            {isSidebarOpen && <LogOut size={16} className="text-slate-500 hover:text-white transition-colors" />}
          </div>
        </div>
      </aside>

      <main className="flex-1 relative flex flex-col h-screen overflow-hidden">
        <header className={cn('h-20 px-8 flex items-center justify-between z-40 transition-all duration-300 shrink-0', scrolled ? 'bg-[#020617]/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent')}>
           <div>
             <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
               <Link href="/dashboard" className="hover:text-indigo-400">Dashboard</Link>
               <ChevronDown size={10} className="-rotate-90" />
               <span className="text-indigo-400 font-medium capitalize">{activeTab}</span>
             </div>
             <h2 className="text-xl font-bold text-white flex items-center gap-2">
               Good afternoon, Alex <span className="text-2xl animate-pulse">👋</span>
             </h2>
           </div>

           <div className="flex items-center gap-4">
              <div className="relative group hidden md:block">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
                 <input 
                   type="text" 
                   placeholder="Search..." 
                   className="w-64 bg-slate-900/50 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                 />
              </div>
              
              <div className="h-6 w-px bg-white/10 mx-2" />

              <Tooltip text="Notifications">
                <button className="relative p-2.5 rounded-full bg-slate-900/50 border border-white/5 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                   <Bell size={18} />
                   <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-[#020617]" />
                </button>
              </Tooltip>

              <button className="p-2.5 rounded-full bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:bg-indigo-500 transition-colors">
                 <Calendar size={18} />
              </button>
           </div>
        </header>

        <div id="dashboard-scroll-area" className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {children}
        </div>
      </main>
    </div>
  );
}
