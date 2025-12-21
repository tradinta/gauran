
"use client";
import { useState } from 'react';
import Background from '@/components/guarantor/background';
import Header from '@/components/guarantor/header';
import Footer from '@/components/guarantor/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const [activeTab, setActiveTab] = useState('marketplace');
  
  return (
    <div className="flex flex-col min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-primary/30 selection:text-primary-foreground">
      <Background />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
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

          <div className="flex justify-center gap-4 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
              <Button size="lg" asChild>
                <Link href="/marketplace">Explore Marketplace</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-slate-700 hover:bg-slate-800 hover:text-white">
                Create a Campaign
              </Button>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
