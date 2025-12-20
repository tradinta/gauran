
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  Wallet, 
  Settings, 
  Bell, 
  Search, 
  Plus, 
  MoreVertical, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronDown, 
  Filter,
  Download,
  Calendar,
  Zap,
  CheckCircle2,
  Clock,
  Activity,
  LogOut,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- UTILS & MOCK DATA ---

const formatCurrency = (val) => new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(val);

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone, badge: 2 },
  { id: 'creators', label: 'My Creators', icon: Users },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
  { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 5 },
  { id: 'analytics', label: 'Analytics', icon: Activity },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const METRICS = [
  { id: 1, label: 'Total Spend', value: 450200, trend: 12.5, type: 'up', period: 'vs last month' },
  { id: 2, label: 'Total Reach', value: 1250000, trend: 8.2, type: 'up', period: 'vs last month' },
  { id: 3, label: 'Avg. Engagement', value: '4.8%', trend: -1.2, type: 'down', period: 'vs benchmark' },
  { id: 4, label: 'Active Creators', value: 42, trend: 5, type: 'neutral', period: 'currently deployed' },
];

const ACTIVE_CAMPAIGNS = [
  {
    id: 101,
    name: "Safaricom 5G Launch",
    status: "Active",
    budget: 850000,
    spent: 425000,
    creators: 12,
    deadline: "2024-11-30",
    progress: 50,
    platform: "Multi",
    avatars: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=faces",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces"
    ]
  },
  {
    id: 102,
    name: "Black Friday Push",
    status: "Review",
    budget: 200000,
    spent: 180000,
    creators: 5,
    deadline: "2024-11-15",
    progress: 90,
    platform: "TikTok",
    avatars: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&fit=crop&crop=faces"
    ]
  },
  {
    id: 103,
    name: "Holiday Brand Awareness",
    status: "Draft",
    budget: 500000,
    spent: 0,
    creators: 0,
    deadline: "2024-12-20",
    progress: 0,
    platform: "Instagram",
    avatars: []
  }
];

const RECENT_ACTIVITY = [
  { id: 1, user: "@jemodon", action: "submitted content", time: "2m ago", type: "submission" },
  { id: 2, user: "@fitwithnadia", action: "requested approval", time: "15m ago", type: "approval" },
  { id: 3, user: "System", action: "Payment released (KES 15k)", time: "1h ago", type: "payment" },
  { id: 4, user: "@tech_trev", action: "posted verified link", time: "2h ago", type: "verification" },
];

// --- MICRO COMPONENTS ---

const Tooltip = ({ children, text }) => (
  <div className="group relative flex items-center">
    {children}
    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-max px-2 py-1 bg-slate-800 text-xs text-white rounded border border-white/10 shadow-xl z-50 animate-in fade-in slide-in-from-bottom-1 duration-200">
      {text}
      <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-slate-800" />
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    Active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Review: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Draft: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    Completed: "bg-blue-500/10 text-blue-400 border-blue-500/20"
  };
  return (
    <span className={cn('px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border', styles[status] || styles.Draft)}>
      {status}
    </span>
  );
};

const Sparkline = ({ data, color = "#6366f1" }) => {
  const points = data.map((d, i) => `${i * 10},${30 - d * 3}`).join(' ');
  return (
    <svg width="100%" height="30" viewBox="0 0 60 30" className="overflow-visible">
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" x2="0" y1="0" y2="1">
           <stop offset="0%" stopColor={color} stopOpacity="0.2" />
           <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M0,30 ${points} L60,30 Z`} fill={`url(#grad-${color.replace('#', '')})`} stroke="none" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const ProgressBar = ({ progress, colorClass = "bg-indigo-500" }) => (
  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
    <div 
      className={cn('h-full rounded-full transition-all duration-1000 ease-out', colorClass)} 
      style={{ width: `${progress}%` }} 
    />
  </div>
);

const UserAvatar = ({ src, fallback, size = "md" }) => {
  const sizeClasses = { sm: "w-6 h-6 text-[9px]", md: "w-8 h-8 text-[10px]", lg: "w-10 h-10 text-xs" };
  return (
    <div className={cn(sizeClasses[size], 'rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center overflow-hidden shrink-0')}>
      {src ? <Image src={src} alt="user" width={40} height={40} className="w-full h-full object-cover" /> : <span className="text-slate-400 font-bold">{fallback}</span>}
    </div>
  );
};

// --- MAIN DASHBOARD COMPONENT ---

export default function VoomaClientDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    const scrollHandler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', scrollHandler);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', scrollHandler);
    };
  }, []);

  const renderMetricCard = (metric) => (
    <div key={metric.id} className="group relative p-6 bg-slate-900/40 border border-white/5 rounded-2xl hover:bg-slate-900/60 hover:border-white/10 transition-all duration-300 overflow-hidden">
       <div className="absolute -inset-px bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
       
       <div className="flex justify-between items-start mb-4 relative z-10">
         <div>
           <p className="text-sm font-medium text-slate-400 mb-1">{metric.label}</p>
           <h3 className="text-2xl font-bold text-white tracking-tight">
             {metric.id === 1 ? formatCurrency(metric.value) : metric.value}
           </h3>
         </div>
         <div className={cn('flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full', 
            metric.type === 'up' ? 'text-emerald-400 bg-emerald-500/10' : 
            metric.type === 'down' ? 'text-red-400 bg-red-500/10' : 'text-slate-400 bg-slate-500/10'
          )}>
           {metric.type === 'up' ? <ArrowUpRight size={12} /> : metric.type === 'down' ? <ArrowDownRight size={12} /> : null}
           {Math.abs(metric.trend)}%
         </div>
       </div>
       
       <div className="relative z-10">
         <Sparkline data={[2, 5, 3, 6, 8, 4, 9]} color={metric.type === 'up' ? '#34d399' : metric.type === 'down' ? '#f87171' : '#94a3b8'} />
         <p className="text-[10px] text-slate-500 mt-2 font-medium uppercase tracking-wide">{metric.period}</p>
       </div>
    </div>
  );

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
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn('group flex items-center w-full p-3 rounded-xl transition-all duration-200 relative overflow-hidden', activeTab === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white')}
            >
              {activeTab === item.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer" />
              )}
              <item.icon size={20} className={cn('shrink-0 transition-colors', activeTab === item.id ? 'text-white' : 'group-hover:text-white')} />
              <span className={cn('ml-3 text-sm font-medium whitespace-nowrap transition-all duration-300', isSidebarOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2', !isSidebarOpen && 'hidden')}>
                {item.label}
              </span>
              {item.badge && isSidebarOpen && (
                <span className="ml-auto bg-indigo-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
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
        
        <header className={cn('h-20 px-8 flex items-center justify-between z-40 transition-all duration-300', scrolled ? 'bg-[#020617]/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent')}>
           <div>
             <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
               <span>Dashboard</span>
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

        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {isLoading ? (
            <div className="h-full flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {METRICS.map(renderMetricCard)}
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full min-h-[500px]">
                  
                  <div className="lg:col-span-2 space-y-8">
                     
                     <div className="bg-[#0f172a]/60 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-6">
                           <div>
                             <h3 className="text-lg font-bold text-white">Active Swarms</h3>
                             <p className="text-xs text-slate-400">Real-time campaign status</p>
                           </div>
                           <div className="flex gap-2">
                             <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-white/20 transition-colors">
                               <Filter size={14} /> Filter
                             </button>
                             <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-white/20 transition-colors">
                               <Download size={14} /> Export
                             </button>
                           </div>
                        </div>

                        <div className="grid grid-cols-12 gap-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 px-2">
                           <div className="col-span-4">Campaign Name</div>
                           <div className="col-span-2">Status</div>
                           <div className="col-span-3">Performance</div>
                           <div className="col-span-2">Creators</div>
                           <div className="col-span-1 text-right">Actions</div>
                        </div>

                        <div className="space-y-2">
                           {ACTIVE_CAMPAIGNS.map((campaign) => (
                             <div key={campaign.id} className="group grid grid-cols-12 gap-4 items-center p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 cursor-pointer">
                                
                                <div className="col-span-4 flex items-center gap-3">
                                   <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', campaign.platform === 'TikTok' ? 'bg-black text-white' : campaign.platform === 'Instagram' ? 'bg-gradient-to-tr from-yellow-400 to-purple-600 text-white' : 'bg-indigo-600 text-white')}>
                                      <Zap size={18} />
                                   </div>
                                   <div>
                                      <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">{campaign.name}</h4>
                                      <p className="text-[10px] text-slate-500">Due {campaign.deadline}</p>
                                   </div>
                                </div>

                                <div className="col-span-2">
                                   <StatusBadge status={campaign.status} />
                                </div>

                                <div className="col-span-3">
                                   <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                      <span>{campaign.progress}% Goals</span>
                                      <span>{formatCurrency(campaign.spent)} Spent</span>
                                   </div>
                                   <ProgressBar progress={campaign.progress} colorClass={campaign.progress > 80 ? 'bg-emerald-500' : 'bg-indigo-500'} />
                                </div>

                                <div className="col-span-2 flex -space-x-2">
                                   {campaign.avatars.map((src, i) => (
                                      <UserAvatar key={i} src={src} size="sm" />
                                   ))}
                                   {campaign.creators > campaign.avatars.length && (
                                      <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[9px] font-bold text-slate-400">
                                        +{campaign.creators - campaign.avatars.length}
                                      </div>
                                   )}
                                </div>

                                <div className="col-span-1 flex justify-end">
                                   <button className="p-1.5 text-slate-500 hover:text-white transition-colors">
                                      <MoreVertical size={16} />
                                   </button>
                                </div>
                             </div>
                           ))}
                        </div>
                     </div>

                     <div className="bg-[#0f172a]/60 border border-white/5 rounded-3xl p-6 h-64 relative overflow-hidden backdrop-blur-sm group">
                        <div className="absolute top-0 right-0 p-6 z-10">
                           <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-xs font-medium text-emerald-400">
                              <Activity size={12} /> Live Tracking
                           </div>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Campaign Reach</h3>
                        <div className="absolute inset-x-0 bottom-0 h-48 opacity-50 group-hover:opacity-70 transition-opacity duration-500">
                           <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
                              <path d="M0,40 L0,30 C10,30 10,15 20,20 C30,25 30,35 40,30 C50,25 50,5 60,10 C70,15 70,25 80,20 C90,15 90,30 100,25 L100,40 Z" fill="url(#chartGradient)" />
                              <defs>
                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.5" />
                                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                                </linearGradient>
                              </defs>
                           </svg>
                        </div>
                     </div>
                  </div>

                  <div className="bg-[#0f172a]/60 border border-white/5 rounded-3xl p-6 backdrop-blur-sm flex flex-col h-full">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                           <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                           Live Feed
                        </h3>
                        <button className="text-xs text-indigo-400 hover:text-indigo-300">View All</button>
                     </div>

                     <div className="flex-1 relative">
                        <div className="absolute top-2 bottom-0 left-[15px] w-px bg-slate-800" />

                        <div className="space-y-6">
                           {RECENT_ACTIVITY.map((item) => (
                             <div key={item.id} className="relative pl-8 group">
                                <div className={cn('absolute left-0 top-1 w-8 h-8 rounded-full border-4 border-[#0f172a] flex items-center justify-center z-10',
                                   item.type === 'submission' ? 'bg-indigo-500' : 
                                   item.type === 'approval' ? 'bg-amber-500' : 
                                   item.type === 'payment' ? 'bg-emerald-500' : 'bg-slate-600'
                                )}>
                                   {item.type === 'submission' && <Zap size={10} className="text-white" />}
                                   {item.type === 'approval' && <Clock size={10} className="text-white" />}
                                   {item.type === 'payment' && <CheckCircle2 size={10} className="text-white" />}
                                   {item.type === 'verification' && <ShieldCheckIcon size={10} className="text-white" />}
                                </div>

                                <div>
                                   <p className="text-sm text-slate-300">
                                      <span className="font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors">{item.user}</span> {item.action}
                                   </p>
                                   <span className="text-xs text-slate-500 block mt-1">{item.time}</span>
                                </div>
                             </div>
                           ))}
                        </div>
                        
                        <div className="mt-8 p-4 bg-slate-900/40 rounded-xl border border-dashed border-slate-800 text-center">
                           <p className="text-xs text-slate-500">Waiting for new events...</p>
                        </div>
                     </div>
                  </div>

               </div>
            </div>
          )}
        </div>
      </main>

    </div>
  );
}

const ShieldCheckIcon = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={props.size} 
    height={props.size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={props.className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
