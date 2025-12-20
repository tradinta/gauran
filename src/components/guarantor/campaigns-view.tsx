"use client";

import { useState } from 'react';
import CampaignWizard from '@/components/guarantor/campaign-wizard';
import { type Influencer } from '@/lib/influencers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Users } from 'lucide-react';
import Link from 'next/link';

interface CampaignsViewProps {
  selectedInfluencers: Influencer[];
  isConfiguring: boolean;
  onExit: () => void;
  onLaunch: (influencers: Influencer[]) => void;
}

export default function CampaignsView({ selectedInfluencers, isConfiguring, onExit, onLaunch }: CampaignsViewProps) {
  
  if (isConfiguring) {
    return <CampaignWizard initialInfluencers={selectedInfluencers} onExit={onExit} />;
  }

  // This will be the view for existing/past campaigns
  return (
    <main className="relative pt-12 pb-12 px-6 max-w-7xl mx-auto z-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight leading-tight">
            Campaigns
          </h1>
          <p className="text-slate-400 max-w-2xl text-lg font-light">
            Track and analyze your influencer campaigns from one place.
          </p>
        </div>
        <Button onClick={() => onLaunch([])} className="mt-4 md:mt-0">
          <Plus className="mr-2 h-4 w-4" />
          Create New Campaign
        </Button>
      </div>

      <Card className="bg-slate-900/40 border-white/10 text-center py-12">
          <CardHeader>
              <div className="mx-auto p-4 bg-slate-800/50 rounded-full w-fit mb-4">
                  <Users className="w-8 h-8 text-slate-500" />
              </div>
              <CardTitle className="text-white">No Active Campaigns</CardTitle>
              <CardDescription>Your active and past campaigns will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
              <p className="text-slate-500">Go to the marketplace to select influencers and start a new campaign.</p>
              <Button variant="ghost" asChild className="mt-4 text-primary hover:text-primary">
                <Link href="/">Browse Marketplace</Link>
              </Button>
          </CardContent>
      </Card>
    </main>
  );
}
