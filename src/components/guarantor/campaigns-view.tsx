"use client";

import CampaignBriefForm from '@/components/guarantor/campaign-brief-form';
import CampaignWizard from '@/components/guarantor/campaign-wizard';
import { type Influencer } from '@/lib/influencers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Users } from 'lucide-react';

interface CampaignsViewProps {
  selectedInfluencers: Influencer[];
  isConfiguring: boolean;
  onExit: () => void;
}

export default function CampaignsView({ selectedInfluencers, isConfiguring, onExit }: CampaignsViewProps) {
  
  if (isConfiguring) {
    return <CampaignWizard initialInfluencers={selectedInfluencers} onExit={onExit} />;
  }

  return (
    <main className="relative pt-12 pb-12 px-6 max-w-7xl mx-auto z-10">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight leading-tight">
          Campaign Management
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto md:mx-0 text-lg font-light">
          Create, track, and analyze your influencer campaigns from one place.
        </p>
      </div>

      <CampaignBriefForm />

      <div className="mt-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <h2 className="text-2xl font-bold text-white mb-2 md:mb-0">Your Campaigns</h2>
            <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New Campaign
            </Button>
        </div>
        <Card className="bg-slate-900/40 border-white/10 text-center">
            <CardHeader>
                <CardTitle className="text-slate-400">No Active Campaigns</CardTitle>
                 <div className="mx-auto p-4 bg-slate-800/50 rounded-full w-fit mt-4">
                    <Users className="w-8 h-8 text-slate-500" />
                 </div>
            </CardHeader>
            <CardContent>
                <p className="text-slate-500">Go to the marketplace to select influencers and start a new campaign.</p>
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
