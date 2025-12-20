
"use client";

import { useState } from 'react';
import type { Influencer } from '@/lib/influencers';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter, Rows, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { type Campaign, OPEN_CAMPAIGNS } from '@/lib/campaigns';
import PlatformIcon from './platform-icon';
import { TIERS } from '@/lib/influencers';
import { cn } from '@/lib/utils';
import SpotlightCard from './spotlight-card';
import { useRouter } from 'next/navigation';
import CampaignWizard from './campaign-wizard';

interface CampaignsViewProps {
  onLaunchWizard: () => void;
  isConfiguring: boolean;
  onExitWizard: () => void;
  initialInfluencers: Influencer[];
}


const CampaignCard = ({ campaign, index }: { campaign: Campaign, index: number }) => {
    const router = useRouter();

    const getStatusPill = (status: Campaign['status']) => {
        switch (status) {
            case 'New':
                return <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    New
                </div>
            case 'Accepting Applications':
                 return <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-xs font-bold">Accepting Applications</div>
            case 'In Progress':
                return <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full text-xs font-bold">In Progress</div>
            default:
                return null;
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: index * 0.05 } }}
            exit={{ opacity: 0, y: 20 }}
            layout
        >
            <SpotlightCard className="group h-full">
                <div className="h-full flex flex-col">
                    <div className="h-48 overflow-hidden relative cursor-pointer" onClick={() => router.push(`/campaigns/${campaign.id}`)}>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent z-10" />
                        <img 
                            src={campaign.coverImage} 
                            alt={campaign.campaignTitle}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        {getStatusPill(campaign.status)}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                         <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{campaign.brandName}</p>
                         <h3 className="font-bold text-lg text-white group-hover:text-primary transition-colors mt-1 mb-3 leading-snug cursor-pointer" onClick={() => router.push(`/campaigns/${campaign.id}`)}>{campaign.campaignTitle}</h3>
                         
                         <div className="flex items-center gap-2 my-2">
                            {campaign.eligibleTiers.map(tier => (
                                <span key={tier} className={cn("text-[10px] font-bold px-2 py-0.5 rounded", TIERS[tier].bg, TIERS[tier].color, "border", TIERS[tier].border)}>
                                    {TIERS[tier].label}
                                </span>
                            ))}
                         </div>
                         
                         <p className="text-sm text-slate-400 line-clamp-2 mt-2 flex-grow">{campaign.campaignGoal}</p>

                         <div className="mt-4 pt-4 border-t border-white/5 flex items-end justify-between">
                            <div>
                                <p className="text-xs text-slate-500">Platforms</p>
                                <div className="flex items-center gap-2 mt-1">
                                    {campaign.platforms.map(p => <PlatformIcon key={p} platform={p} />)}
                                </div>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 text-right">Compensation</p>
                                <p className="text-emerald-400 font-bold text-right">{campaign.compensation}</p>
                            </div>
                         </div>
                    </div>
                     <div className="p-3 bg-slate-950/50">
                        <Button className="w-full font-bold" variant="outline" onClick={() => router.push(`/campaigns/${campaign.id}`)}>
                            View Details & Apply
                        </Button>
                    </div>
                </div>
            </SpotlightCard>
        </motion.div>
    );
};


export default function CampaignsView({ onLaunchWizard, isConfiguring, onExitWizard, initialInfluencers }: CampaignsViewProps) {
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  if (isConfiguring) {
    return <CampaignWizard initialInfluencers={initialInfluencers} onExit={onExitWizard} />;
  }
  
  return (
    <main className="relative pt-12 pb-12 px-6 max-w-7xl mx-auto z-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight leading-tight">
            Open Campaigns
          </h1>
          <p className="text-slate-400 max-w-2xl text-lg font-light">
            Browse and apply to campaigns from leading brands in the region.
          </p>
        </div>
        <Button onClick={onLaunchWizard} className="mt-4 md:mt-0">
          <Plus className="mr-2 h-4 w-4" />
          Create Campaign
        </Button>
      </div>

       <div className="flex items-center justify-between gap-4 mb-6">
            <div className="relative group w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                type="text" 
                placeholder="Search campaigns by brand, industry..." 
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600"
                />
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="hidden md:inline-flex"><Filter size={16} /></Button>
                <div className="flex items-center p-1 rounded-lg bg-slate-800/70 border border-white/10">
                    <Button variant={layout === 'grid' ? "ghost" : "ghost"} size="icon" className={cn("h-8 w-8", layout === 'grid' && "bg-white/10 text-white")} onClick={() => setLayout('grid')}><LayoutGrid size={16}/></Button>
                    <Button variant={layout === 'list' ? "ghost" : "ghost"} size="icon" className={cn("h-8 w-8", layout === 'list' && "bg-white/10 text-white")} onClick={() => setLayout('list')}><Rows size={16}/></Button>
                </div>
            </div>
       </div>

      <div className={cn("grid gap-6", layout === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1')}>
          <AnimatePresence>
            {OPEN_CAMPAIGNS.map((campaign, index) => (
                <CampaignCard key={campaign.id} campaign={campaign} index={index} />
            ))}
          </AnimatePresence>
      </div>

    </main>
  );
}
