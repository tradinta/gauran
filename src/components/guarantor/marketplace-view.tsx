
"use client";

import React from 'react';
import type { Influencer } from '@/lib/influencers';
import { INFLUENCERS } from '@/lib/influencers';
import SearchFilterBar from '@/components/guarantor/search-filter-bar';
import InfluencerCard from '@/components/guarantor/influencer-card';

interface MarketplaceViewProps {
  influencers: Influencer[];
  setFilteredInfluencers: React.Dispatch<React.SetStateAction<Influencer[]>>;
  onInfluencerClick: (influencer: Influencer) => void;
  onToggleCampaign: (influencer: Influencer) => void;
  campaignSelection: Influencer[];
}

export default function MarketplaceView({ influencers, setFilteredInfluencers, onInfluencerClick, onToggleCampaign, campaignSelection }: MarketplaceViewProps) {
  
  const handleFilterChange = (filter: string) => {
    if (filter === 'ALL') {
      setFilteredInfluencers(INFLUENCERS);
    } else {
      setFilteredInfluencers(INFLUENCERS.filter(i => i.tier === filter));
    }
  };

  const handleSearch = (searchTerm: string) => {
    const lowercasedTerm = searchTerm.toLowerCase();
    setFilteredInfluencers(
      INFLUENCERS.filter(i =>
        i.name.toLowerCase().includes(lowercasedTerm) ||
        i.handle.toLowerCase().includes(lowercasedTerm) ||
        i.category.toLowerCase().includes(lowercasedTerm)
      )
    );
  };
  
  return (
    <main className="relative pt-32 pb-12 px-6 max-w-7xl mx-auto z-10">

      <SearchFilterBar onFilterChange={handleFilterChange} onSearch={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {influencers.map((influencer) => (
          <InfluencerCard 
            key={influencer.id}
            influencer={influencer}
            onCardClick={() => onInfluencerClick(influencer)}
            onToggleSelection={() => onToggleCampaign(influencer)}
            isSelected={campaignSelection.some(i => i.id === influencer.id)}
          />
        ))}
      </div>
    </main>
  );
}
