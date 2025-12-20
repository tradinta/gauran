'use client';

import React from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Filter,
  Download,
  MoreVertical,
  Zap,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

// --- UTILS & MOCK DATA (Adapted from original component) ---

const formatCurrency = (val: number) =>
  new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(
    val
  );

const METRICS = [
  {
    id: 1,
    label: 'Total Spend',
    value: 450200,
    trend: 12.5,
    type: 'up',
    period: 'vs last month',
    isCurrency: true,
  },
  {
    id: 2,
    label: 'Total Reach',
    value: 1250000,
    trend: 8.2,
    type: 'up',
    period: 'vs last month',
  },
  {
    id: 3,
    label: 'Avg. Engagement',
    value: 4.8,
    suffix: '%',
    trend: -1.2,
    type: 'down',
    period: 'vs benchmark',
  },
  {
    id: 4,
    label: 'Active Creators',
    value: 42,
    trend: 5,
    type: 'neutral',
    period: 'currently deployed',
  },
];

const ACTIVE_CAMPAIGNS = [
  {
    id: 101,
    name: 'Safaricom 5G Launch',
    status: 'Active',
    budget: 850000,
    spent: 425000,
    creators: 12,
    deadline: '2024-11-30',
    progress: 50,
    platform: 'Multi',
    avatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=faces',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces',
    ],
  },
  {
    id: 102,
    name: 'Black Friday Push',
    status: 'Review',
    budget: 200000,
    spent: 180000,
    creators: 5,
    deadline: '2024-11-15',
    progress: 90,
    platform: 'TikTok',
    avatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&fit=crop&crop=faces',
    ],
  },
  {
    id: 103,
    name: 'Holiday Brand Awareness',
    status: 'Draft',
    budget: 500000,
    spent: 0,
    creators: 0,
    deadline: '2024-12-20',
    progress: 0,
    platform: 'Instagram',
    avatars: [],
  },
];

const RECENT_ACTIVITY = [
  {
    id: 1,
    user: '@jemodon',
    action: 'submitted content',
    time: '2m ago',
    type: 'submission',
  },
  {
    id: 2,
    user: '@fitwithnadia',
    action: 'requested approval',
    time: '15m ago',
    type: 'approval',
  },
  {
    id: 3,
    user: 'System',
    action: 'Payment released (KES 15k)',
    time: '1h ago',
    type: 'payment',
  },
  {
    id: 4,
    user: '@tech_trev',
    action: 'posted verified link',
    time: '2h ago',
    type: 'verification',
  },
];

// --- MICRO COMPONENTS (can be extracted to separate files later) ---

const Sparkline = ({ data, color = '#6366f1' }: {data: number[], color?: string}) => {
  const points = data.map((d, i) => `${i * 10},${30 - d * 3}`).join(' ');
  return (
    <svg
      width="100%"
      height="30"
      viewBox="0 0 60 30"
      className="overflow-visible"
    >
      <defs>
        <linearGradient
          id={`grad-${color.replace('#', '')}`}
          x1="0"
          x2="0"
          y1="0"
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`M0,30 ${points} L60,30 Z`}
        fill={`url(#grad-${color.replace('#', '')})`}
        stroke="none"
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const ProgressBar = ({ progress, colorClass = 'bg-indigo-500' }: {progress: number, colorClass?: string}) => (
  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
    <div
      className={cn('h-full rounded-full transition-all duration-1000 ease-out', colorClass)}
      style={{ width: `${progress}%` }}
    />
  </div>
);

const UserAvatar = ({ src, size = 'md' }: {src: string, size?: 'sm' | 'md' | 'lg'}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };
  return (
    <div
      className={cn(
        sizeClasses[size],
        'rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center overflow-hidden shrink-0'
      )}
    >
      <Image
        src={src}
        alt="user"
        width={size === 'sm' ? 24 : size === 'md' ? 32 : 40}
        height={size === 'sm' ? 24 : size === 'md' ? 32 : 40}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

const StatusBadge = ({ status }: {status: string}) => {
  const styles: {[key: string]: string} = {
    Active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Review: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Draft: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    Completed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };
  return (
    <span
      className={cn(
        'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border',
        styles[status] || styles.Draft
      )}
    >
      {status}
    </span>
  );
};


const ShieldCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
);


// --- MAIN DASHBOARD OVERVIEW PAGE ---

export default function DashboardOverviewPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {METRICS.map(metric => (
          <div
            key={metric.id}
            className="group relative p-6 bg-slate-900/40 border border-white/5 rounded-2xl hover:bg-slate-900/60 hover:border-white/10 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute -inset-px bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">
                  {metric.label}
                </p>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {metric.isCurrency
                    ? formatCurrency(metric.value)
                    : metric.value.toLocaleString()}
                  {metric.suffix}
                </h3>
              </div>
              <div
                className={cn(
                  'flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full',
                  metric.type === 'up'
                    ? 'text-emerald-400 bg-emerald-500/10'
                    : metric.type === 'down'
                    ? 'text-red-400 bg-red-500/10'
                    : 'text-slate-400 bg-slate-500/10'
                )}
              >
                {metric.type === 'up' ? (
                  <ArrowUpRight size={12} />
                ) : metric.type === 'down' ? (
                  <ArrowDownRight size={12} />
                ) : null}
                {Math.abs(metric.trend)}%
              </div>
            </div>
            <div className="relative z-10">
              <Sparkline
                data={[2, 5, 3, 6, 8, 4, 9]}
                color={
                  metric.type === 'up'
                    ? '#34d399'
                    : metric.type === 'down'
                    ? '#f87171'
                    : '#94a3b8'
                }
              />
              <p className="text-[10px] text-slate-500 mt-2 font-medium uppercase tracking-wide">
                {metric.period}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Split: Campaigns Table & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full min-h-[500px]">
        {/* Left Column: Campaigns & Chart */}
        <div className="lg:col-span-2 space-y-8">
          {/* Active Campaigns Card */}
          <div className="bg-[#0f172a]/60 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Active Swarms</h3>
                <p className="text-xs text-slate-400">
                  Real-time campaign status
                </p>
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

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 px-2">
              <div className="col-span-4">Campaign Name</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-3">Performance</div>
              <div className="col-span-2">Creators</div>
              <div className="col-span-1 text-right">Actions</div>
            </div>

            {/* Table Rows */}
            <div className="space-y-2">
              {ACTIVE_CAMPAIGNS.map(campaign => (
                <div
                  key={campaign.id}
                  className="group grid grid-cols-12 gap-4 items-center p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 cursor-pointer"
                >
                  <div className="col-span-4 flex items-center gap-3">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
                        campaign.platform === 'TikTok'
                          ? 'bg-black text-white'
                          : campaign.platform === 'Instagram'
                          ? 'bg-gradient-to-tr from-yellow-400 to-purple-600 text-white'
                          : 'bg-indigo-600 text-white'
                      )}
                    >
                      <Zap size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {campaign.name}
                      </h4>
                      <p className="text-[10px] text-slate-500">
                        Due {campaign.deadline}
                      </p>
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
                    <ProgressBar
                      progress={campaign.progress}
                      colorClass={
                        campaign.progress > 80
                          ? 'bg-emerald-500'
                          : 'bg-indigo-500'
                      }
                    />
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

          {/* Visual Chart Section (SVG Mockup) */}
          <div className="bg-[#0f172a]/60 border border-white/5 rounded-3xl p-6 h-64 relative overflow-hidden backdrop-blur-sm group">
            <div className="absolute top-0 right-0 p-6 z-10">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-xs font-medium text-emerald-400">
                <Activity size={12} /> Live Tracking
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Campaign Reach
            </h3>
            <div className="absolute inset-x-0 bottom-0 h-48 opacity-50 group-hover:opacity-70 transition-opacity duration-500">
              <svg
                viewBox="0 0 100 40"
                className="w-full h-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,40 L0,30 C10,30 10,15 20,20 C30,25 30,35 40,30 C50,25 50,5 60,10 C70,15 70,25 80,20 C90,15 90,30 100,25 L100,40 Z"
                  fill="url(#chartGradient)"
                />
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.5" />
                    <stop
                      offset="100%"
                      stopColor="#6366f1"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Column: Live Activity Feed */}
        <div className="bg-[#0f172a]/60 border border-white/5 rounded-3xl p-6 backdrop-blur-sm flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Live Feed
            </h3>
            <button className="text-xs text-indigo-400 hover:text-indigo-300">
              View All
            </button>
          </div>

          <div className="flex-1 relative">
            <div className="absolute top-2 bottom-0 left-[15px] w-px bg-slate-800" />

            <div className="space-y-6">
              {RECENT_ACTIVITY.map(item => (
                <div key={item.id} className="relative pl-8 group">
                  <div
                    className={cn(
                      'absolute left-0 top-1 w-8 h-8 rounded-full border-4 border-[#0f172a] flex items-center justify-center z-10',
                      item.type === 'submission'
                        ? 'bg-indigo-500'
                        : item.type === 'approval'
                        ? 'bg-amber-500'
                        : item.type === 'payment'
                        ? 'bg-emerald-500'
                        : 'bg-slate-600'
                    )}
                  >
                    {item.type === 'submission' && <Zap size={10} className="text-white" />}
                    {item.type === 'approval' && <Clock size={10} className="text-white" />}
                    {item.type === 'payment' && <CheckCircle2 size={10} className="text-white" />}
                    {item.type === 'verification' && <ShieldCheckIcon width={10} height={10} className="text-white" />}
                  </div>

                  <div>
                    <p className="text-sm text-slate-300">
                      <span className="font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors">
                        {item.user}
                      </span>{' '}
                      {item.action}
                    </p>
                    <span className="text-xs text-slate-500 block mt-1">
                      {item.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-slate-900/40 rounded-xl border border-dashed border-slate-800 text-center">
              <p className="text-xs text-slate-500">
                Waiting for new events...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
