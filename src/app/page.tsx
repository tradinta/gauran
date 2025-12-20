
"use client";
import { useState } from 'react';
import type { Influencer } from '@/lib/influencers';
import { INFLUENCERS } from '@/lib/influencers';

import Background from '@/components/guarantor/background';
import Header from '@/components/guarantor/header';
import Footer from '@/components/guarantor/footer';
import MarketplaceView from '@/components/guarantor/marketplace-view';
import CampaignsView from '@/components/guarantor/campaigns-view';
import WalletView from '@/components/guarantor/wallet-view';
import InfluencerModal from '@/components/guarantor/influencer-modal';
import CampaignTray from '@/components/guarantor/campaign-tray';
import { AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import CampaignWizard from '@/components/guarantor/campaign-wizard';

export default function Home() {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [filteredInfluencers, setFilteredInfluencers] = useState<Influencer[]>(INFLUENCERS);
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);
  const [campaignSelection, setCampaignSelection] = useState<Influencer[]>([]);
  const [isConfiguringCampaign, setIsConfiguringCampaign] = useState(false);
  const router = useRouter();

  const handleToggleCampaign = (influencer: Influencer) => {
    setCampaignSelection(prev =>
      prev.some(i => i.id === influencer.id)
        ? prev.filter(i => i.id !== influencer.id)
        : [...prev, influencer]
    );
  };

  const handleLaunchCampaign = (influencers?: Influencer[]) => {
    const influencersToConfigure = influencers || campaignSelection;
    if (influencersToConfigure.length === 0) {
      // If we are on campaigns tab and click "Create New", it's ok to have 0.
      setActiveTab('campaigns');
      return;
    }
    setIsConfiguringCampaign(true);
    // We navigate to the campaigns tab, which will now show the wizard
    setActiveTab('campaigns');
  };

  const handleExitCampaignConfig = () => {
    setIsConfiguringCampaign(false);
    // Go back to the marketplace after finishing a configuration
    setActiveTab('marketplace'); 
  }

  const renderContent = () => {
    if (isConfiguringCampaign) {
      return <CampaignWizard initialInfluencers={campaignSelection} onExit={handleExitCampaignConfig} />;
    }

    switch(activeTab) {
      case 'marketplace':
        return (
          <MarketplaceView
            influencers={filteredInfluencers}
            setFilteredInfluencers={setFilteredInfluencers}
            onInfluencerClick={setSelectedInfluencer}
            onToggleCampaign={handleToggleCampaign}
            campaignSelection={campaignSelection}
          />
        );
      case 'campaigns':
        return <CampaignsView selectedInfluencers={campaignSelection} onExit={handleExitCampaignConfig} />;
      case 'wallet':
        return <WalletView />;
      default:
        return null;
    }
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-primary/30 selection:text-primary-foreground">
      <Background />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-grow">
        {renderContent()}
      </div>

      <Footer />

      <AnimatePresence>
        {selectedInfluencer && (
          <InfluencerModal 
            influencer={selectedInfluencer} 
            onClose={() => setSelectedInfluencer(null)}
            onToggleCampaign={handleToggleCampaign}
            isSelected={campaignSelection.some(i => i.id === selectedInfluencer.id)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {campaignSelection.length > 0 && !isConfiguringCampaign && activeTab === 'marketplace' && (
           <CampaignTray
              selectedInfluencers={campaignSelection}
              onRemove={(id) => setCampaignSelection(prev => prev.filter(i => i.id !== id))}
              onLaunch={() => handleLaunchCampaign()}
           />
        )}
      </AnimatePresence>
    </div>
  );
}
