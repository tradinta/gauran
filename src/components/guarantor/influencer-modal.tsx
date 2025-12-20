"use client";

import Image from 'next/image';
import { 
  X, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Wallet, 
  Video, 
  Clock, 
  Zap, 
  ArrowUpRight,
  Plus,
  Check
} from 'lucide-react';
import { type Influencer, TIERS } from '@/lib/influencers';
import { cn } from '@/lib/utils';
import StatBadge from './stat-badge';
import { Button } from '@/components/ui/button';

interface InfluencerModalProps {
  influencer: Influencer | null;
  onClose: () => void;
  onToggleCampaign: (influencer: Influencer) => void;
  isSelected: boolean;
}

export default function InfluencerModal({ influencer, onClose, onToggleCampaign, isSelected }: InfluencerModalProps) {
  if (!influencer) return null;

  const tierInfo = TIERS[influencer.tier];

  const handleToggle = () => {
    onToggleCampaign(influencer);
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-4xl bg-[#0f172a] rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        <div className="md:w-2/5 relative h-64 md:h-auto">
          <Image src={influencer.image} alt={influencer.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0f172a]" />
          
          <div className="absolute top-4 left-4 z-10">
             <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
                <div className={cn('w-2 h-2 rounded-full', influencer.reliability === '100%' ? 'bg-accent shadow-[0_0_10px_hsl(var(--accent))]' : 'bg-amber-500')} />
                <span className="text-xs font-medium text-white">Active Now</span>
             </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 md:hidden">
            <h2 className="text-3xl font-bold text-white mb-1">{influencer.name}</h2>
            <p className="text-slate-400">{influencer.handle}</p>
          </div>
        </div>

        <div className="md:w-3/5 p-6 md:p-10 overflow-y-auto scrollbar-hide bg-[#0f172a]">
           <div className="flex justify-between items-start mb-6">
             <div className="hidden md:block">
               <h2 className="text-3xl font-black text-white mb-1 tracking-tight">{influencer.name}</h2>
               <div className="flex items-center gap-3">
                 <p className="text-slate-400 font-medium">{influencer.handle}</p>
                 <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded border', tierInfo.bg, tierInfo.color, tierInfo.border)}>
                   {tierInfo.label}
                 </span>
               </div>
             </div>
             <button onClick={onClose} className="p-2 bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-colors">
                <X size={20} />
             </button>
           </div>

           <p className="text-slate-300 mb-8 leading-relaxed font-light text-lg">
             {influencer.bio}
           </p>

           <div className="grid grid-cols-3 gap-3 mb-8">
             <StatBadge icon={Users} value={influencer.followers} label="Reach" />
             <StatBadge icon={TrendingUp} value={influencer.engagement} label="Engagement" highlight={true} subtext="Top 5%" />
             <StatBadge icon={ShieldCheck} value={influencer.reliability} label="Trust Score" />
           </div>

           <div className="bg-slate-900/80 rounded-2xl p-6 border border-white/5 mb-8 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] pointer-events-none group-hover:bg-primary/20 transition-colors" />
             
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <Wallet size={16} className="text-primary" /> 
                  Standard Pricing
                </h3>
                <span className="text-xs text-slate-500 italic">Verified Rates</span>
             </div>

             <div className="space-y-4">
               {Object.entries(influencer.rateCard).map(([key, price]) => (
                 <div key={key} className="flex justify-between items-center p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 cursor-pointer">
                   <div className="flex items-center gap-3">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', 
                        key === 'reel' ? 'bg-pink-500/20 text-pink-400' : key === 'story' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                      )}>
                        {key === 'reel' ? <Video size={14} /> : key === 'story' ? <Clock size={14} /> : <Zap size={14} />}
                      </div>
                      <span className="text-slate-300 capitalize font-medium">{key === 'post' ? 'Feed Post' : key === 'reel' ? 'Reel / TikTok' : '24h Story'}</span>
                   </div>
                   <div className="flex items-center gap-3">
                     <span className="text-white font-mono font-bold">{price}</span>
                     <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center hover:border-primary hover:bg-primary/20 transition-all">
                        <div className="w-2 h-2 rounded-full bg-primary opacity-0 hover:opacity-100" />
                     </div>
                   </div>
                 </div>
               ))}
             </div>
           </div>

           <div className="flex gap-4">
             <Button className="flex-1 group relative overflow-hidden bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all active:scale-[0.98]">
               <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
               <span className="relative flex items-center justify-center gap-2">
                 Book {influencer.name.split(' ')[0]} 
                 <ArrowUpRight size={18} />
               </span>
             </Button>
             <Button 
                variant="outline" 
                size="lg" 
                className={cn("px-6 py-4 rounded-xl border-white/10 transition-colors", 
                  isSelected 
                    ? "bg-green-500/20 text-green-400 hover:bg-green-500/30 border-green-500/30"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                )} 
                onClick={handleToggle}
              >
               {isSelected ? <Check size={20} /> : <Plus size={20} />}
             </Button>
           </div>
           
           <div className="mt-6 text-center">
             <p className="text-xs text-slate-500">Funds held in escrow until proof of work is verified.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
