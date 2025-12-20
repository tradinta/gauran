"use client";

import { useMemo } from 'react';
import Image from 'next/image';
import { type Influencer, TIERS } from '@/lib/influencers';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Users, Star, Mic } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface Step1TiersProps {
  influencers: Influencer[];
}

const TIER_ORDER = ['CELEB', 'MACRO', 'MICRO', 'NANO'];

const TIER_ICONS = {
    CELEB: Crown,
    MACRO: Users,
    MICRO: Star,
    NANO: Mic
}

export default function Step1Tiers({ influencers }: Step1TiersProps) {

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

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Review Your Selection</h2>
        <p className="text-slate-400">Here are the influencers you've selected, grouped by their tier.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {TIER_ORDER.map(tier => {
          const tierInfluencers = groupedInfluencers[tier as keyof typeof TIERS];
          if (!tierInfluencers || tierInfluencers.length === 0) return null;
          
          const tierInfo = TIERS[tier as keyof typeof TIERS];
          const Icon = TIER_ICONS[tier as keyof typeof TIERS];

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
