'use client';

import { useState } from 'react';
import {
  Filter,
  Plus,
  Search,
  List,
  LayoutGrid,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';

const MOCK_CAMPAIGNS = [
  {
    id: 'scl-001',
    name: 'Launch Our New Organic Juice Line',
    brand: 'Soko Freshi',
    status: 'Active',
    budget: 15000,
    endDate: '2024-12-15',
    progress: 75,
    coverImage:
      'https://images.unsplash.com/photo-1578873729-68931b6b4284?w=400',
  },
  {
    id: 'scl-002',
    name: 'The Ultimate Weekend Getaway',
    brand: 'Maasai Mara Connect',
    status: 'Active',
    budget: 250000,
    endDate: '2025-01-20',
    progress: 20,
    coverImage:
      'https://images.unsplash.com/photo-1534401835259-c491415c84a5?w=400',
  },
  {
    id: 'scl-003',
    name: 'Unbox the Future: The T1 Smartphone',
    brand: 'TechNext KE',
    status: 'Review',
    budget: 70000,
    endDate: '2024-11-30',
    progress: 95,
    coverImage:
      'https://images.unsplash.com/photo-1588822452436-5509b78822d3?w=400',
  },
  {
    id: 'scl-004',
    name: 'Street Style Story',
    brand: 'Nairobi Fashion Week',
    status: 'Completed',
    budget: 8000,
    endDate: '2024-10-31',
    progress: 100,
    coverImage:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400',
  },
  {
    id: 'scl-005',
    name: 'Holiday Gifting Guide',
    brand: 'Carrefour Kenya',
    status: 'Draft',
    budget: 50000,
    endDate: '2024-12-24',
    progress: 0,
    coverImage:
      'https://images.unsplash.com/photo-1574966761345-c49270501a1c?w=400',
  },
];

const StatusBadge = ({ status }: { status: string }) => {
  const styles: { [key: string]: string } = {
    Active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Review: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Draft: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    Completed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };
  return (
    <span
      className={cn(
        'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border',
        styles[status] || styles.Draft
      )}
    >
      {status}
    </span>
  );
};

export default function DashboardCampaignsPage() {
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const CampaignCard = ({
    campaign,
  }: {
    campaign: typeof MOCK_CAMPAIGNS[0];
  }) => (
    <Card className="bg-slate-900/40 border-white/5 overflow-hidden hover:border-white/10 transition-colors duration-300">
      <CardHeader className="p-0">
        <Image
          src={`${campaign.coverImage}&fit=crop&q=80`}
          alt={campaign.name}
          width={400}
          height={200}
          className="w-full h-40 object-cover"
        />
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-xs text-slate-400">{campaign.brand}</p>
        <h3 className="font-bold text-white text-md mt-1 truncate">
          {campaign.name}
        </h3>
        <div className="flex justify-between items-center mt-4">
          <StatusBadge status={campaign.status} />
          <p className="text-xs text-slate-500">Ends {campaign.endDate}</p>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <div className="w-full">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Progress</span>
            <span>{campaign.progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full', campaign.status === 'Completed' ? 'bg-blue-500' : 'bg-indigo-500')}
              style={{ width: `${campaign.progress}%` }}
            />
          </div>
        </div>
      </CardFooter>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Campaign Management</h2>
          <p className="text-sm text-slate-400">
            View, edit, and track all your campaigns in one place.
          </p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]">
          <Plus size={16} className="mr-2" />
          New Campaign
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-6 p-2 bg-slate-900/40 border border-white/5 rounded-xl">
        <div className="relative group flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search by name, brand..."
            className="w-full bg-transparent border-none rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none placeholder:text-slate-500"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="bg-slate-800 border-white/10 text-slate-300"
            >
              <Filter size={14} className="mr-2" />
              Status
              <ChevronDown size={14} className="ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40 bg-slate-900 border-white/10 text-white">
            <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuCheckboxItem>Active</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Review</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Draft</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Completed</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center p-1 rounded-lg bg-slate-800/70 border border-white/10">
          <Button variant={layout === 'grid' ? "ghost" : "ghost"} size="icon" className={cn("h-8 w-8", layout === 'grid' && "bg-white/10 text-white")} onClick={() => setLayout('grid')}><LayoutGrid size={16}/></Button>
          <Button variant={layout === 'list' ? "ghost" : "ghost"} size="icon" className={cn("h-8 w-8", layout === 'list' && "bg-white/10 text-white")} onClick={() => setLayout('list')}><List size={16}/></Button>
        </div>
      </div>

      {/* Campaigns Grid/List */}
      <div
        className={cn(
          'grid gap-6',
          layout === 'grid'
            ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
            : 'grid-cols-1'
        )}
      >
        {MOCK_CAMPAIGNS.map(campaign => (
          <CampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </div>
  );
}
