'use client'

import React from 'react';
import {
  Search,
  Filter,
  Users,
  Star,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

const MOCK_CREATORS = [
    {
        id: 1,
        name: "Jemo the Don",
        handle: "@jemodon_official",
        image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200",
        tags: ["Music", "Lifestyle", "Comedy"],
        followers: "2.4M",
        engagement: "4.2%",
        campaigns: 5,
    },
    {
        id: 2,
        name: "Nadia Fitness",
        handle: "@fitwithnadia",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
        tags: ["Fitness", "Health", "Wellness"],
        followers: "450K",
        engagement: "8.5%",
        campaigns: 8,
    },
    {
        id: 3,
        name: "Tech Trev",
        handle: "@trev_reviews",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
        tags: ["Tech", "Gadgets", "Reviews"],
        followers: "45K",
        engagement: "12.1%",
        campaigns: 12,
    },
     {
        id: 5,
        name: "Sheng Talk",
        handle: "@shengtalk_daily",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200",
        tags: ["Culture", "Comedy"],
        followers: "88K",
        engagement: "9.2%",
        campaigns: 3,
    },
];


const CreatorCard = ({creator}: {creator: typeof MOCK_CREATORS[0]}) => {
    return (
        <Card className="bg-slate-900/40 border-white/5 hover:border-white/10 transition-colors duration-300 flex flex-col">
            <CardContent className="p-6 flex flex-col items-center text-center flex-1">
                <Image src={`${creator.image}&fit=crop&q=80`} alt={creator.name} width={96} height={96} className="w-24 h-24 rounded-full object-cover border-4 border-slate-800" />
                <h3 className="font-bold text-white text-lg mt-4">{creator.name}</h3>
                <p className="text-sm text-indigo-400">{creator.handle}</p>
                <div className="flex flex-wrap gap-2 justify-center my-4">
                    {creator.tags.map(tag => <Badge key={tag} variant="secondary" className="bg-slate-800 text-slate-300">{tag}</Badge>)}
                </div>

                <div className="grid grid-cols-2 gap-4 w-full my-4 text-sm border-t border-b border-white/5 py-4">
                    <div className="text-center">
                        <p className="font-bold text-white">{creator.followers}</p>
                        <p className="text-xs text-slate-400">Followers</p>
                    </div>
                     <div className="text-center">
                        <p className="font-bold text-white">{creator.engagement}</p>
                        <p className="text-xs text-slate-400">Engagement</p>
                    </div>
                </div>
                
                <p className="text-xs text-slate-400"><span className="font-bold text-white">{creator.campaigns}</span> campaigns together</p>

            </CardContent>
             <div className="p-4 border-t border-white/5 flex gap-2">
                    <Button variant="outline" className="w-full bg-slate-800 border-white/10">
                        <MessageSquare size={14} className="mr-2" /> Message
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                        <ArrowUpRight size={16} />
                    </Button>
                </div>
        </Card>
    )
}


export default function DashboardCreatorsPage() {
  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">My Creators</h2>
          <p className="text-sm text-slate-400">
            Manage your network of trusted influencers.
          </p>
        </div>
        <Button variant="outline" className="bg-slate-800 border-white/10">
          <Users size={16} className="mr-2" />
          Find New Creators
        </Button>
      </div>

       {/* Toolbar */}
      <div className="flex items-center gap-4 mb-6 p-2 bg-slate-900/40 border border-white/5 rounded-xl">
        <div className="relative group flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search by name, handle, tag..."
            className="w-full bg-transparent border-none rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none placeholder:text-slate-500"
          />
        </div>
        <Button
            variant="outline"
            className="bg-slate-800 border-white/10 text-slate-300"
        >
            <Filter size={14} className="mr-2" />
            Filter
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {MOCK_CREATORS.map(creator => <CreatorCard key={creator.id} creator={creator} />)}
      </div>

    </div>
  );
}
