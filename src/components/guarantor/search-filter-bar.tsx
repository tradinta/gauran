"use client";

import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TIERS } from '@/lib/influencers';

interface SearchFilterBarProps {
  onFilterChange: (filter: string) => void;
  onSearch: (searchTerm: string) => void;
}

const tierFilters = ['ALL', ...Object.keys(TIERS)] as const;

export default function SearchFilterBar({ onFilterChange, onSearch }: SearchFilterBarProps) {
  const [activeFilter, setActiveFilter] = useState<typeof tierFilters[number]>('ALL');

  const handleFilterClick = (filter: typeof tierFilters[number]) => {
    setActiveFilter(filter);
    onFilterChange(filter);
  };

  return (
    <div className="sticky top-24 z-30 mb-10">
      <div className="absolute inset-0 bg-[#020617]/80 backdrop-blur-xl -m-4 rounded-2xl border border-white/5 shadow-2xl" />
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 p-2">
         <div className="relative group w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by niche, name, or tag..." 
              onChange={(e) => onSearch(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600"
            />
         </div>

         <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
           {tierFilters.map((t) => (
             <button 
               key={t}
               onClick={() => handleFilterClick(t)}
               className={cn(
                 'px-5 py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all border whitespace-nowrap',
                 activeFilter === t 
                 ? 'bg-primary text-primary-foreground border-primary/80 shadow-[0_0_20px_hsl(var(--primary)/0.3)]' 
                 : 'bg-slate-800/50 text-slate-400 border-white/5 hover:bg-slate-700 hover:text-white'
               )}
             >
               {t === 'ALL' ? 'ALL TIERS' : t}
             </button>
           ))}
           <button className="p-2.5 rounded-lg bg-slate-800/50 border border-white/5 text-slate-400 hover:text-white">
              <Filter size={18} />
           </button>
         </div>
      </div>
    </div>
  );
}
