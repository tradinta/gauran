
'use client';

import React from 'react';
import { notFound, useRouter } from 'next/navigation';
import { OPEN_CAMPAIGNS, type Campaign } from '@/lib/campaigns';
import { TIERS, type Tier } from '@/lib/influencers';
import Background from '@/components/guarantor/background';
import Header from '@/components/guarantor/header';
import Footer from '@/components/guarantor/footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Briefcase, Calendar, Target, Users, CheckCircle, Send, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';
import PlatformIcon from '@/components/guarantor/platform-icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const DetailItem = ({ icon, label, value }: { icon: React.ElementType, label: string, value: string | React.ReactNode }) => (
    <div className="flex items-start gap-4">
        <div className="p-3 bg-slate-800/50 rounded-lg border border-white/5">
            <div className="w-8 h-8 flex items-center justify-center bg-primary/10 rounded-md text-primary">
                {React.createElement(icon, { size: 20 })}
            </div>
        </div>
        <div>
            <p className="text-sm text-slate-400">{label}</p>
            <p className="text-lg font-bold text-white">{value}</p>
        </div>
    </div>
);

export default function CampaignDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const campaign = OPEN_CAMPAIGNS.find(c => c.id === params.id);

    if (!campaign) {
        notFound();
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#020617] text-slate-200 font-sans">
            <Background />
            <Header activeTab="campaigns" setActiveTab={() => {}} />

            <main className="flex-grow pt-24">
                <div className="max-w-6xl mx-auto px-6 py-12">
                    <Button variant="ghost" onClick={() => router.back()} className="mb-8 text-slate-400 hover:text-white">
                        <ArrowLeft className="mr-2" />
                        Back to Campaigns
                    </Button>

                    <div className="relative w-full h-80 rounded-3xl overflow-hidden border border-white/10 mb-8">
                        <img src={campaign.coverImage} alt={campaign.campaignTitle} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-8 left-8">
                            <p className="text-lg font-bold text-slate-300">{campaign.brandName}</p>
                            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl">
                                {campaign.campaignTitle}
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2 space-y-12">
                           <Card className="bg-transparent border-none shadow-none">
                             <CardHeader className="px-0">
                                 <CardTitle className="text-3xl font-bold text-white flex items-center gap-3">
                                    <Target className="text-primary"/>
                                    Campaign Goal
                                 </CardTitle>
                             </CardHeader>
                             <CardContent className="px-0">
                                 <p className="text-lg text-slate-300 leading-relaxed font-light">{campaign.campaignGoal}</p>
                             </CardContent>
                           </Card>

                           <Card className="bg-transparent border-none shadow-none">
                             <CardHeader className="px-0">
                                 <CardTitle className="text-3xl font-bold text-white flex items-center gap-3">
                                    <Briefcase className="text-primary"/>
                                    Deliverables
                                 </CardTitle>
                             </CardHeader>
                             <CardContent className="px-0 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {['1x Reel/TikTok', '3x Stories', '1x Static Post', 'Link in Bio (7 days)'].map(item => (
                                    <div key={item} className="flex items-center gap-3 p-4 bg-slate-900/50 rounded-xl border border-white/10">
                                        <CheckCircle className="text-green-500" />
                                        <p className="text-white font-medium">{item}</p>
                                    </div>
                                ))}
                             </CardContent>
                           </Card>
                        </div>
                        
                        <div className="sticky top-28">
                            <Card className="bg-slate-900/60 border border-white/10 backdrop-blur-xl">
                                <CardHeader>
                                    <CardTitle className="text-white">Campaign Overview</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <DetailItem icon={DollarSign} label="Compensation" value={campaign.compensation} />
                                    <DetailItem icon={Calendar} label="Status" value={campaign.status} />
                                    
                                    <div>
                                        <p className="text-sm text-slate-400 mb-2">Target Influencers</p>
                                        <div className="flex flex-wrap gap-2">
                                            {campaign.eligibleTiers.map(tier => (
                                                <span key={tier} className={cn("text-xs font-bold px-3 py-1 rounded-full", TIERS[tier].bg, TIERS[tier].color, "border", TIERS[tier].border)}>
                                                    {TIERS[tier].label}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm text-slate-400 mb-2">Required Platforms</p>
                                        <div className="flex items-center gap-3">
                                            {campaign.platforms.map(p => <PlatformIcon key={p} platform={p} size={20} />)}
                                        </div>
                                    </div>

                                    <Button size="lg" className="w-full font-bold text-lg py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.4)]">
                                        Apply Now
                                        <Send className="ml-2" />
                                    </Button>

                                     <div className="text-center">
                                         <p className="text-sm text-white font-bold">{campaign.applicants}/{campaign.slots} Slots Filled</p>
                                         <div className="w-full bg-slate-800 rounded-full h-2.5 mt-2">
                                            <div className="bg-primary h-2.5 rounded-full" style={{width: `${(campaign.applicants/campaign.slots)*100}%`}}></div>
                                        </div>
                                     </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}