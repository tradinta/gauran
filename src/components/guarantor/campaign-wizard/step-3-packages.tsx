"use client";

import { useState, useMemo } from 'react';
import type { Influencer, Tier } from '@/lib/influencers';
import { TIERS } from '@/lib/influencers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import PlatformIcon from '@/components/guarantor/platform-icon';


type StepProps = {
  data: { influencers: Influencer[] };
  updateData: (data: any) => void;
};

const ALL_DELIVERABLES = [
  { id: 'instagram-reel', platform: 'instagram', label: 'Instagram Reel', icon: <PlatformIcon platform="instagram" /> },
  { id: 'instagram-post', platform: 'instagram', label: 'Instagram Post', icon: <PlatformIcon platform="instagram" /> },
  { id: 'instagram-story', platform: 'instagram', label: 'Instagram Story', icon: <PlatformIcon platform="instagram" /> },
  { id: 'tiktok-video', platform: 'tiktok', label: 'TikTok Video', icon: <PlatformIcon platform="tiktok" /> },
  { id: 'twitter-post', platform: 'twitter', label: 'Tweet / Post', icon: <PlatformIcon platform="twitter" /> },
  { id: 'youtube-short', platform: 'youtube', label: 'YouTube Short', icon: <PlatformIcon platform="youtube" /> },
  { id: 'youtube-video', platform: 'youtube', label: 'YouTube Video', icon: <PlatformIcon platform="youtube" /> },
  { id: 'facebook-post', platform: 'facebook', label: 'Facebook Post', icon: <PlatformIcon platform="facebook" /> },
  { id: 'facebook-story', platform: 'facebook', label: 'Facebook Story', icon: <PlatformIcon platform="facebook" /> },
];


const TIER_ORDER: Tier[] = ['CELEB', 'MACRO', 'MICRO', 'NANO'];

export default function Step3DefinePackages({ data, updateData }: StepProps) {
  const [packages, setPackages] = useState<Record<Tier, any[]>>({
    CELEB: [],
    MACRO: [{ id: 1, deliverables: [{ type: 'instagram-reel', quantity: 1 }, { type: 'instagram-story', quantity: 2 }], contentSource: 'influencer' }],
    MICRO: [],
    NANO: [],
  });
  
  const availablePlatforms = useMemo(() => {
    const platforms = new Set<string>();
    data.influencers.forEach(inf => {
      inf.platforms.forEach(p => platforms.add(p));
    });
    return platforms;
  }, [data.influencers]);

  const availableDeliverables = useMemo(() => {
    return ALL_DELIVERABLES.filter(d => availablePlatforms.has(d.platform));
  }, [availablePlatforms]);

  const influencersByTier = TIER_ORDER.filter(tier => 
    data.influencers.some(inf => inf.tier === tier)
  );

  const updatePackage = (tier: Tier, pkgIndex: number, newPackageData: any) => {
    const newPackages = { ...packages };
    newPackages[tier][pkgIndex] = { ...newPackages[tier][pkgIndex], ...newPackageData };
    setPackages(newPackages);
    // updateData({ packages: newPackages });
  };
  
  const addPackage = (tier: Tier) => {
    const newPackages = { ...packages };
    newPackages[tier].push({ id: Date.now(), deliverables: [], contentSource: 'influencer' });
    setPackages(newPackages);
  };
  
  const removePackage = (tier: Tier, pkgIndex: number) => {
    const newPackages = { ...packages };
    newPackages[tier].splice(pkgIndex, 1);
    setPackages(newPackages);
  };
  
  const updateDeliverable = (tier: Tier, pkgIndex: number, delivType: string, quantity: number) => {
    const newPackages = { ...packages };
    const pkg = newPackages[tier][pkgIndex];
    const existing = pkg.deliverables.find(d => d.type === delivType);
    if (quantity > 0) {
      if (existing) {
        existing.quantity = quantity;
      } else {
        pkg.deliverables.push({ type: delivType, quantity });
      }
    } else {
      pkg.deliverables = pkg.deliverables.filter(d => d.type !== delivType);
    }
    setPackages(newPackages);
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">Define Deliverable Packages</h2>
        <p className="text-slate-400 mt-2 max-w-2xl mx-auto">
          Create packages of content you expect from influencers. You can set different packages for each tier.
        </p>
      </div>

      <div className="space-y-10">
        {influencersByTier.map(tier => {
          const tierInfo = TIERS[tier];
          return (
            <Card key={tier} className="bg-slate-900/40 border-white/10 overflow-hidden">
              <CardHeader className={cn("p-4 border-b border-white/10", tierInfo.bg)}>
                 <div className="flex items-center justify-between">
                    <CardTitle className={cn("text-lg", tierInfo.color)}>{tierInfo.label} Tier</CardTitle>
                     <p className="text-xs font-bold text-slate-300 bg-slate-800/50 px-2 py-1 rounded">{data.influencers.filter(i => i.tier === tier).length} Influencers</p>
                 </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {packages[tier].length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-slate-400 mb-4">No packages defined for this tier.</p>
                        <Button onClick={() => addPackage(tier)}>
                            <Plus className="mr-2" /> Add Package
                        </Button>
                    </div>
                ) : (
                    packages[tier].map((pkg, pkgIndex) => (
                        <div key={pkg.id} className="p-4 rounded-xl bg-slate-950/70 border border-white/10">
                            <div className="flex justify-between items-center mb-4">
                                <Label className="text-base text-white">Package {pkgIndex + 1}</Label>
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white">
                                        <Copy size={14} />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-500" onClick={() => removePackage(tier, pkgIndex)}>
                                        <Trash size={14} />
                                    </Button>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="text-xs text-slate-400 mb-2 block">Deliverables</Label>
                                    <div className="space-y-3">
                                    {availableDeliverables.length > 0 ? availableDeliverables.map(deliv => {
                                        const currentVal = pkg.deliverables.find(d => d.type === deliv.id)?.quantity || 0;
                                        return (
                                        <div key={deliv.id} className="flex items-center justify-between p-2 rounded-md bg-slate-800/60">
                                            <div className="flex items-center gap-2">
                                                {deliv.icon}
                                                <span className="text-sm font-medium text-slate-300">{deliv.label}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Button size="icon" variant="outline" className="h-7 w-7 bg-slate-900" onClick={() => updateDeliverable(tier, pkgIndex, deliv.id, Math.max(0, currentVal - 1))}>-</Button>
                                                <Input type="number" value={currentVal} readOnly className="w-12 h-7 text-center bg-transparent border-0" />
                                                <Button size="icon" variant="outline" className="h-7 w-7 bg-slate-900" onClick={() => updateDeliverable(tier, pkgIndex, deliv.id, currentVal + 1)}>+</Button>
                                            </div>
                                        </div>
                                    )}) : (
                                      <p className="text-sm text-slate-500 text-center py-4">No relevant platforms for deliverables found for the selected influencers.</p>
                                    )}
                                    </div>
                                </div>
                                <div>
                                     <Label className="text-xs text-slate-400 mb-2 block">Content Creation</Label>
                                     <div className="space-y-3">
                                        <div 
                                            onClick={() => updatePackage(tier, pkgIndex, {contentSource: 'influencer'})}
                                            className={cn("p-3 rounded-md border cursor-pointer transition-colors", pkg.contentSource === 'influencer' ? 'bg-primary/10 border-primary/30' : 'bg-slate-800/60 border-transparent hover:border-white/10')}>
                                            <div className="flex items-start gap-3">
                                                <Checkbox checked={pkg.contentSource === 'influencer'} className="mt-1"/>
                                                <div>
                                                    <p className="font-bold text-white">Influencer Created</p>
                                                    <p className="text-xs text-slate-400">Influencers create and edit their own content based on the brief.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div 
                                            onClick={() => updatePackage(tier, pkgIndex, {contentSource: 'brand'})}
                                            className={cn("p-3 rounded-md border cursor-pointer transition-colors", pkg.contentSource === 'brand' ? 'bg-primary/10 border-primary/30' : 'bg-slate-800/60 border-transparent hover:border-white/10')}>
                                            <div className="flex items-start gap-3">
                                                <Checkbox checked={pkg.contentSource === 'brand'} className="mt-1"/>
                                                <div>
                                                    <p className="font-bold text-white">Brand Provided</p>
                                                    <p className="text-xs text-slate-400">You will provide the final, edited content for influencers to post.</p>
                                                </div>
                                            </div>
                                        </div>
                                     </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
                {packages[tier].length > 0 && (
                    <>
                    <Separator className="my-4 bg-white/10" />
                    <Button variant="outline" onClick={() => addPackage(tier)}>
                        <Plus className="mr-2" /> Add Another Package Option
                    </Button>
                    </>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  );
}

    