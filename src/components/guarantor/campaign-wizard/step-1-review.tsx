
"use client";

import { useMemo } from 'react';
import Image from 'next/image';
import { type Influencer, TIERS, type Tier } from '@/lib/influencers';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Users, Star, Mic, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

type StepProps = {
  data: { 
    influencers: Influencer[];
    targetTiers: Tier[];
  };
  updateData: (data: any) => void;
};

const TIER_ORDER: (keyof typeof TIERS)[] = ['CELEB', 'MACRO', 'MICRO', 'NANO'];

const TIER_ICONS = {
    CELEB: Crown,
    MACRO: Users,
    MICRO: Star,
    NANO: Mic
}

export default function Step1ReviewSelection({ data, updateData }: StepProps) {
  const { influencers, targetTiers } = data;
  const isDirectOutreach = influencers.length > 0;

  const handleRemove = (influencerId: number) => {
    updateData({ influencers: influencers.filter(inf => inf.id !== influencerId) });
  };
  
  const handleTierToggle = (tier: Tier) => {
    const newTiers = targetTiers.includes(tier)
        ? targetTiers.filter(t => t !== tier)
        : [...targetTiers, tier];
    updateData({ targetTiers: newTiers });
  };

  const groupedInfluencers = useMemo(() => {
    const groups: Partial<Record<keyof typeof TIERS, Influencer[]>> = {};
    for (const influencer of influencers) {
      if (!groups[influencer.tier]) {
        groups[influencer.tier] = [];
      }
      groups[influencer.tier]!.push(influencer);
    }
    return groups;
  }, [influencers]);

  if (isDirectOutreach) {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-white">Review Your Selection</h2>
                <p className="text-slate-400 mt-2">Here are the {influencers.length} influencers you've chosen, grouped by tier.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {TIER_ORDER.map(tier => {
                const tierInfluencers = groupedInfluencers[tier];
                if (!tierInfluencers || tierInfluencers.length === 0) return null;
                
                const tierInfo = TIERS[tier];
                const Icon = TIER_ICONS[tier];

                return (
                    <Card key={tier} className="bg-slate-900/40 border-white/10">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className={cn("w-10 h-10 flex items-center justify-center rounded-lg border", tierInfo.bg, tierInfo.border)}>
                                <Icon className={cn("w-5 h-5", tierInfo.color)} />
                            </div>
                            <div>
                                <CardTitle className={cn("text-xl", tierInfo.color)}>{tierInfo.label} Influencers</CardTitle>
                                <CardDescription>{tierInfluencers.length} selected</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-4">
                        <AnimatePresence>
                            {tierInfluencers.map((inf, index) => (
                            <motion.div
                                key={inf.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1, transition: { delay: index * 0.05 } }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="relative"
                            >
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-700 hover:border-primary transition-colors">
                                                <Image src={inf.image} alt={inf.name} width={64} height={64} className="object-cover" />
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="font-bold">{inf.name}</p>
                                            <p className="text-slate-400">{inf.handle}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <Button
                                    size="icon"
                                    variant="destructive"
                                    onClick={() => handleRemove(inf.id)}
                                    className="absolute -top-1 -right-1 w-6 h-6 bg-slate-700 hover:bg-red-500 text-white rounded-full flex items-center justify-center border-2 border-slate-900 z-10"
                                >
                                    <X size={12} />
                                </Button>
                            </motion.div>
                            ))}
                        </AnimatePresence>
                        </div>
                    </CardContent>
                    </Card>
                );
                })}
            </div>
        </div>
    );
  }

  // UI for creating an Open Campaign
  return (
    <div className="space-y-8">
        <div className="text-center">
            <h2 className="text-3xl font-bold text-white">Define Target Influencers</h2>
            <p className="text-slate-400 mt-2 max-w-2xl mx-auto">
                Choose which influencer tiers are eligible to see and apply for this campaign.
            </p>
        </div>

        <div className="max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TIER_ORDER.map(tier => {
                const tierInfo = TIERS[tier];
                const Icon = TIER_ICONS[tier];
                const isSelected = targetTiers.includes(tier);

                return (
                    <div 
                        key={tier}
                        onClick={() => handleTierToggle(tier)}
                        className={cn(
                            "p-6 rounded-2xl border-2 transition-all cursor-pointer",
                            isSelected ? "bg-primary/10 border-primary/50" : "bg-slate-900/40 border-white/10 hover:border-white/20"
                        )}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Icon className={cn("w-5 h-5", isSelected ? tierInfo.color : 'text-slate-400')} />
                                <h3 className={cn("font-bold text-lg", isSelected ? 'text-white' : 'text-slate-300')}>{tierInfo.label}</h3>
                            </div>
                            <Checkbox checked={isSelected} className="border-slate-600"/>
                        </div>
                        <p className="text-xs text-slate-500">
                           {
                                tier === 'NANO' ? '1k-10k followers. Hyper-engaged niche communities.' :
                                tier === 'MICRO' ? '10k-100k followers. High trust and conversion.' :
                                tier === 'MACRO' ? '100k-1M followers. Broad reach and awareness.' :
                                '1M+ followers. Mass market, celebrity-level impact.'
                           }
                        </p>
                    </div>
                )
            })}
        </div>
    </div>
  );
}
