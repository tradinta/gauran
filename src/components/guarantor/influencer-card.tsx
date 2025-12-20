"use client";

import Image from 'next/image';
import { CheckCircle, Star, ChevronRight } from 'lucide-react';
import type { Influencer } from '@/lib/influencers';
import { TIERS } from '@/lib/influencers';
import SpotlightCard from '@/components/guarantor/spotlight-card';
import PlatformIcon from '@/components/guarantor/platform-icon';
import { cn } from '@/lib/utils';

interface InfluencerCardProps {
  influencer: Influencer;
  onClick: () => void;
}

export default function InfluencerCard({ influencer, onClick }: InfluencerCardProps) {
  const tierInfo = TIERS[influencer.tier];

  return (
    <SpotlightCard 
      onClick={onClick}
      className="group cursor-pointer hover:shadow-2xl hover:shadow-primary/10"
    >
      <div className="h-full flex flex-col">
        {/* Image Area */}
        <div className="h-48 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10" />
          <Image 
            src={influencer.image} 
            alt={influencer.name} 
            width={800}
            height={800}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          
          <div className="absolute top-4 left-4 z-20 flex gap-2">
             <div className="px-2 py-1 rounded bg-black/60 backdrop-blur border border-white/10 text-[10px] font-bold text-white flex items-center gap-1">
                <Star size={10} className="text-yellow-400 fill-yellow-400" />
                {influencer.reliability}
             </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 pt-2 relative z-20 flex-1 flex flex-col">
           <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-xl text-white group-hover:text-primary transition-colors flex items-center gap-2">
                  {influencer.name}
                  <CheckCircle size={16} className="text-primary fill-primary/20" />
                </h3>
                <p className="text-slate-500 text-sm font-medium">{influencer.category}</p>
              </div>
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center border",
                tierInfo.border,
                tierInfo.bg
              )}>
                 <span className={cn("text-[10px] font-black", tierInfo.color)}>{influencer.tier[0]}</span>
              </div>
           </div>

           <div className="grid grid-cols-3 gap-2 mb-6 p-3 bg-slate-950/50 rounded-xl border border-white/5">
              <div className="text-center border-r border-white/5">
                 <p className="text-white font-bold text-sm">{influencer.followers}</p>
                 <p className="text-[9px] text-slate-500 uppercase tracking-wide">Reach</p>
              </div>
              <div className="text-center border-r border-white/5">
                 <p className="text-accent font-bold text-sm">{influencer.engagement}</p>
                 <p className="text-[9px] text-slate-500 uppercase tracking-wide">Engage</p>
              </div>
              <div className="text-center">
                 <p className="text-slate-300 font-bold text-sm">4.9</p>
                 <p className="text-[9px] text-slate-500 uppercase tracking-wide">Rating</p>
              </div>
           </div>

           <div className="mt-auto flex items-center justify-between">
              <div className="flex -space-x-2">
                 {influencer.platforms.slice(0, 3).map((p, i) => (
                   <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-[#020617] flex items-center justify-center z-10">
                      <PlatformIcon platform={p} size={14} />
                   </div>
                 ))}
              </div>
              <span className="text-xs font-bold text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1">
                 View Rates <ChevronRight size={14} />
              </span>
           </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
