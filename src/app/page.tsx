"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { INFLUENCERS } from '@/lib/influencers';
import type { Influencer } from '@/lib/influencers';
import Header from '@/components/guarantor/header';
import Footer from '@/components/guarantor/footer';
import Background from '@/components/guarantor/background';
import InfluencerModal from '@/components/guarantor/influencer-modal';
import MarketplaceView from '@/components/guarantor/marketplace-view';
import CampaignsView from '@/components/guarantor/campaigns-view';
import WalletView from '@/components/guarantor/wallet-view';
import { Toaster } from '@/components/ui/toaster';

export default function GuarantorApp() {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);
  const [filteredInfluencers, setFilteredInfluencers] = useState<Influencer[]>(INFLUENCERS);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-body overflow-x-hidden">
      <Suspense>
        <Background />
      </Suspense>

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="relative z-10">
        {activeTab === 'marketplace' && (
          <MarketplaceView 
            influencers={filteredInfluencers}
            setFilteredInfluencers={setFilteredInfluencers}
            onInfluencerClick={(influencer) => setSelectedInfluencer(influencer)}
          />
        )}
        {activeTab === 'campaigns' && <CampaignsView />}
        {activeTab === 'wallet' && <WalletView />}
      </div>

      <Suspense>
        {selectedInfluencer && (
          <InfluencerModal influencer={selectedInfluencer} onClose={() => setSelectedInfluencer(null)} />
        )}
      </Suspense>
      
      <Footer />
      <Toaster />
    </div>
  );
}
