
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  LayoutDashboard, 
  Megaphone, 
  Wallet, 
  Settings, 
  Bell, 
  Star,
  CheckCircle2,
  Clock,
  LogOut,
  MessageSquare,
  TrendingUp,
  Award,
  Video,
  Edit,
  ArrowUpRight,
  Eye,
  Heart,
  MessageCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// --- UTILS & MOCK DATA ---

const formatCurrency = (val: number) => new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(val);
const formatNumber = (val: number) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(val);


const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'campaigns', label: 'My Campaigns', icon: Megaphone, badge: 1 },
  { id: 'wallet', label: 'My Wallet', icon: Wallet },
  { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 3 },
  { id: 'analytics', label: 'Performance', icon: TrendingUp },
  { id: 'profile', label: 'My Profile', icon: Star },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const PERFORMANCE_METRICS = [
  { id: 1, label: 'Total Earnings', value: 82500, type: 'currency' },
  { id: 2, label: 'Avg. Engagement', value: 9.8, suffix: '%', trend: 0.5, type: 'up' },
  { id: 3, label: 'Campaigns Won', value: 4, trend: 1, type: 'up' },
  { id: 4, label: 'Success Score', value: 98, suffix: '%', trend: -1, type: 'down' },
];

const ACTIVE_TASKS = [
  { 
    id: 1, 
    campaign: "Safaricom 5G Launch", 
    task: "Submit 1x TikTok Draft", 
    status: "Pending", 
    dueDate: "2024-11-25",
    platform: "TikTok",
  },
  { 
    id: 2, 
    campaign: "Java House Coffee", 
    task: "Post Approved Instagram Reel", 
    status: "Approved", 
    dueDate: "2024-11-22",
    platform: "Instagram",
  },
  { 
    id: 3, 
    campaign: "Java House Coffee", 
    task: "Submit 2x Story Drafts", 
    status: "Submitted", 
    dueDate: "2024-11-21",
    platform: "Instagram",
  },
];

const RECENT_EARNINGS = [
  { id: 1, campaign: "KCB Bank Campaign", amount: 15000, date: "2024-11-18" },
  { id: 2, campaign: "Odibets Partnership", amount: 25000, date: "2024-11-12" },
  { id: 3, campaign: "East Africa Breweries", amount: 40000, date: "2024-11-05" },
];

// --- MICRO COMPONENTS ---

const StatusBadge = ({ status }: {status: string}) => {
  const styles: {[key: string]: string} = {
    Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Submitted: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    "Changes Requested": "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border', styles[status] || 'bg-slate-500/10 text-slate-400 border-slate-500/20')}>
      {status}
    </span>
  );
};

const UserAvatar = ({ src, size = "lg" }: {src: string, size?: 'md'| 'lg'}) => {
  const sizeClasses = { md: "w-10 h-10", lg: "w-20 h-20" };
  return (
    <div className={cn(sizeClasses[size], 'rounded-full border-2 border-slate-700 bg-slate-800 flex items-center justify-center overflow-hidden shrink-0 shadow-lg')}>
      <Image src={src} alt="user" width={80} height={80} className="w-full h-full object-cover" />
    </div>
  );
};


// --- MAIN DASHBOARD COMPONENT ---

export default function InfluencerDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-purple-500/30 selection:text-purple-200">
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-900/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      <aside className="w-64 relative z-20 flex flex-col h-screen border-r border-white/5 bg-slate-900/60 backdrop-blur-xl">
        <div className="h-20 flex items-center px-6 border-b border-white/5">
          <div className="flex items-center gap-3 text-white">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-teal-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <Star className="text-white fill-white" size={16} />
            </div>
            <span className="text-xl font-black tracking-tight">Creator</span>
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn('group flex items-center w-full p-3 rounded-xl transition-colors duration-200', activeTab === item.id ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white')}
            >
              <item.icon size={20} />
              <span className="ml-3 text-sm font-medium">{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-purple-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
             <LogOut size={16} className="text-slate-500 hover:text-white transition-colors" />
             <span className="text-sm font-medium text-slate-400 hover:text-white">Logout</span>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in-50 duration-500">
            
            <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-8 backdrop-blur-sm flex items-center gap-8">
              <UserAvatar src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&h=160&fit=crop&crop=faces" size="lg" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-black text-white tracking-tight">Sheng Talk</h1>
                        <p className="text-purple-400 font-medium text-lg">@shengtalk_daily</p>
                    </div>
                    <Button variant="outline" className="bg-slate-800 border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white">
                        <Edit size={14} className="mr-2" /> Edit Profile
                    </Button>
                </div>
                <div className="flex items-center gap-4 mt-4 text-sm">
                    <div className="flex items-center gap-1.5"><Star size={14} className="text-amber-400" /><span className="text-slate-300">Micro Influencer</span></div>
                    <div className="w-px h-4 bg-white/10" />
                    <div className="flex items-center gap-1.5"><MessageSquare size={14} className="text-teal-400" /><span className="text-slate-300">Culture & Comedy</span></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PERFORMANCE_METRICS.map(metric => (
                  <div key={metric.id} className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl">
                    <p className="text-sm font-medium text-slate-400 mb-2">{metric.label}</p>
                    <div className="flex items-baseline gap-2">
                        <h3 className="text-3xl font-bold text-white">
                        {metric.type === 'currency' ? formatCurrency(metric.value as number) : `${metric.value}${metric.suffix || ''}`}
                        </h3>
                        {metric.trend && (
                            <div className={cn('flex items-center text-xs font-bold', metric.type === 'up' ? 'text-emerald-400' : 'text-red-400')}>
                                <ArrowUpRight size={12} className={cn(metric.type === 'down' && 'rotate-90')}/>
                                {Math.abs(metric.trend as number)}%
                            </div>
                        )}
                    </div>
                  </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-bold text-white">My Active Tasks</h3>
                      <button className="text-xs text-purple-400 hover:text-purple-300 font-bold">View All Campaigns</button>
                  </div>
                  <div className="space-y-3">
                    {ACTIVE_TASKS.map(task => (
                      <div key={task.id} className="grid grid-cols-3 gap-4 items-center p-3 rounded-xl bg-slate-800/50 border border-white/5">
                        <div className="col-span-2">
                            <p className="font-bold text-white text-sm">{task.task}</p>
                            <p className="text-xs text-slate-400">{task.campaign} &middot; Due: {task.dueDate}</p>
                        </div>
                        <div className="flex items-center justify-end gap-4">
                          <StatusBadge status={task.status} />
                          <Button variant="ghost" size="icon" className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700">
                             <ArrowUpRight size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-6">Recent Earnings</h3>
                <div className="space-y-4">
                  {RECENT_EARNINGS.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium text-slate-300">{item.campaign}</p>
                        <p className="text-xs text-slate-500">{item.date}</p>
                      </div>
                      <p className="text-sm font-mono font-bold text-emerald-400">{formatCurrency(item.amount)}</p>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full text-center py-2 text-xs font-bold text-purple-400 hover:text-purple-300 bg-transparent border-purple-500/20 hover:bg-purple-500/10">
                    View Wallet
                  </Button>
                </div>
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}
