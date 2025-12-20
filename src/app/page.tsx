"use client";

import React, { useState, Suspense } from 'react';
import { INFLUENCERS } from '@/lib/influencers';
import type { Influencer } from '@/lib/influencers';
import Header from '@/components/guarantor/header';
import Footer from '@/components/guarantor/footer';
import Background from '@/components/guarantor/background';
import InfluencerModal from '@/components/guarantor/influencer-modal';
import MarketplaceView from '@/components/guarantor/marketplace-view';
import CampaignsView from '@/components/guarantor/campaigns-view';
import WalletView from '@/components/guarantor/wallet-view';
import CampaignTray from '@/components/guarantor/campaign-tray';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

export default function GuarantorApp() {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);
  const [filteredInfluencers, setFilteredInfluencers] = useState<Influencer[]>(INFLUENCERS);
  const [campaignSelection, setCampaignSelection] = useState<Influencer[]>([]);
  const { toast } = useToast();

  const handleToggleCampaignSelection = (influencer: Influencer) => {
    setCampaignSelection((prev) => {
      const isInCampaign = prev.some((i) => i.id === influencer.id);
      if (isInCampaign) {
        return prev.filter((i) => i.id !== influencer.id);
      } else {
        toast({
          title: "Influencer Added",
          description: `${influencer.name} has been added to your campaign selection.`,
        });
        return [...prev, influencer];
      }
    });
  };

  const handleRemoveFromCampaign = (influencerId: number) => {
    setCampaignSelection((prev) => prev.filter((i) => i.id !== influencerId));
  };
  
  const handleLaunchCampaign = () => {
    // For now, just switches to the campaigns tab and clears selection
    setActiveTab('campaigns');
    setCampaignSelection([]);
    toast({
      title: 'Campaign Configuration',
      description: 'Configure your campaign details for the selected influencers.',
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-body overflow-x-hidden">
      <Suspense>
        <Background />
      </Suspense>

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="relative z-10 pb-32">
        {activeTab === 'marketplace' && (
          <MarketplaceView 
            influencers={filteredInfluencers}
            setFilteredInfluencers={setFilteredInfluencers}
            onInfluencerClick={(influencer) => setSelectedInfluencer(influencer)}
            onToggleCampaign={handleToggleCampaignSelection}
            campaignSelection={campaignSelection}
          />
        )}
        {activeTab === 'campaigns' && <CampaignsView />}
        {activeTab === 'wallet' && <WalletView />}
      </div>

      <Suspense>
        {selectedInfluencer && (
          <InfluencerModal 
            influencer={selectedInfluencer} 
            onClose={() => setSelectedInfluencer(null)} 
            onToggleCampaign={handleToggleCampaignSelection}
            isSelected={campaignSelection.some(i => i.id === selectedInfluencer.id)}
          />
        )}
      </Suspense>
      
      <CampaignTray 
        selectedInfluencers={campaignSelection}
        onRemove={handleRemoveFromCampaign}
        onLaunch={handleLaunchCampaign}
      />
      
      <Footer />
      <Toaster />
    </div>
  );
}
