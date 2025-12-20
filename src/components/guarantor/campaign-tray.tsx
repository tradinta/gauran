"use client";

import Image from 'next/image';
import { type Influencer } from '@/lib/influencers';
import { Button } from '@/components/ui/button';
import { ArrowRight, Settings, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface CampaignTrayProps {
  selectedInfluencers: Influencer[];
  onRemove: (influencerId: number) => void;
  onLaunch: () => void;
}

export default function CampaignTray({ selectedInfluencers, onRemove, onLaunch }: CampaignTrayProps) {
  const totalCost = selectedInfluencers.reduce((acc, influencer) => {
    // A simplified cost - sums up the 'post' rate.
    const price = parseInt(influencer.rateCard.post.replace('KES ', '').replace(/,/g, ''));
    return acc + price;
  }, 0);

  if (selectedInfluencers.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-40"
    >
      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              <AnimatePresence>
                {selectedInfluencers.slice(0, 5).map((inf) => (
                  <motion.div
                    key={inf.id}
                    layout
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="relative"
                  >
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                           <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-700">
                             <Image src={inf.image} alt={inf.name} width={48} height={48} className="object-cover" />
                           </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{inf.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <button
                      onClick={() => onRemove(inf.id)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-slate-600 hover:bg-red-500 text-white rounded-full flex items-center justify-center border-2 border-slate-900"
                    >
                      <X size={12} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {selectedInfluencers.length > 5 && (
              <div className="text-slate-400 font-bold">
                + {selectedInfluencers.length - 5} more
              </div>
            )}
            <div>
              <p className="text-white font-bold text-lg">{selectedInfluencers.length} Influencers Selected</p>
              <p className="text-slate-400 text-sm">Est. Reach: calculating...</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-slate-400 text-sm">Est. Cost</p>
              <p className="text-white font-bold text-lg">KES {totalCost.toLocaleString()}</p>
            </div>
            <Button
              onClick={onLaunch}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[0_0_20px_hsl(var(--primary)/0.4)]"
            >
              Configure Campaign
              <Settings className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
