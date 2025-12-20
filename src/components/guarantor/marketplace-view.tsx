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
      <div className="mb-20 text-center relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6 animate-in slide-in-from-bottom-4 fade-in duration-700">
           <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
           Live Marketplace
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-100">
          Deploy your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 animate-gradient-x">Influence Swarm</span>
        </h1>
        
        <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light mb-10 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-200">
          Coordinate verified creators at scale. No DMs. No guesswork. Just outcomes.
          <span className="block mt-2 text-slate-500 text-sm">Powered by data, protected by escrow.</span>
        </p>

        <div className="flex justify-center gap-8 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
           <div className="text-center">
              <h4 className="text-2xl font-bold text-white">48h</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Turnaround</p>
           </div>
           <div className="w-px h-10 bg-white/10" />
           <div className="text-center">
              <h4 className="text-2xl font-bold text-white">100%</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Verified</p>
           </div>
           <div className="w-px h-10 bg-white/10" />
           <div className="text-center">
              <h4 className="text-2xl font-bold text-white">0%</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Risk</p>
           </div>
        </div>
      </div>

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
