
"use client";

import { useState } from 'react';
import type { Influencer } from '@/lib/influencers';
import Background from '@/components/guarantor/background';
import Header from '@/components/guarantor/header';
import Footer from '@/components/guarantor/footer';
import CampaignsView from '@/components/guarantor/campaigns-view';
import { useSearchParams } from 'next/navigation';

export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState('campaigns');
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [initialInfluencers, setInitialInfluencers] = useState<Influencer[]>([]);
  const searchParams = useSearchParams();

  // A simple way to trigger the wizard from another page
  useState(() => {
    if (searchParams.get('wizard') === 'true') {
        setIsConfiguring(true);
    }
  });


  const handleLaunchWizard = () => {
    // In a real app, we might pass selected influencers here
    setInitialInfluencers([]); 
    setIsConfiguring(true);
  };

  const handleExitWizard = () => {
    setIsConfiguring(false);
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-primary/30 selection:text-primary-foreground">
      <Background />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-grow">
        <CampaignsView
            onLaunchWizard={handleLaunchWizard}
            isConfiguring={isConfiguring}
            onExitWizard={handleExitWizard}
            initialInfluencers={initialInfluencers}
        />
      </div>

      <Footer />
    </div>
  );
}
