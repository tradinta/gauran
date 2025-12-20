"use client";

import Image from 'next/image';
import { type Influencer, TIERS } from '@/lib/influencers';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Edit, Users, Goal, FileText, Package, Calendar, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

type StepProps = {
  data: any;
  updateData: (data: any) => void;
};

const formatCurrency = (val: number) => new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(val);

export default function Step5ReviewAndLaunch({ data }: StepProps) {
  const { influencers, name, goal, brief, packages, schedule, sendProducts } = data;

  const totalCost = influencers.reduce((acc: number, inf: Influencer) => {
    // This is a dummy calculation. A real implementation would be more complex.
    const baseRate = parseInt(inf.rateCard.post.replace(/[KES,]/g, ''));
    return acc + baseRate;
  }, 0);
  
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">Review & Launch</h2>
        <p className="text-slate-400 mt-2 max-w-2xl mx-auto">
          This is the final step. Review all campaign details below before launching.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
            {/* Campaign Details */}
            <Card className="bg-slate-900/40 border-white/10">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between text-white">
                        <span>Campaign Details</span>
                        <Button variant="ghost" size="sm"><Edit className="mr-2"/>Edit</Button>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                        <FileText className="text-primary"/>
                        <div>
                            <p className="text-xs text-slate-400">Campaign Name</p>
                            <p className="text-white font-bold">{name || 'Not Set'}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Goal className="text-primary"/>
                        <div>
                            <p className="text-xs text-slate-400">Primary Goal</p>
                            <p className="text-white font-bold">{goal || 'Not Set'}</p>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-950/50 rounded-lg border border-white/5">
                        <p className="text-xs text-slate-400 mb-1">Generated Brief</p>
                        <p className="text-sm text-slate-300 line-clamp-3">
                            {brief || 'No brief generated.'}
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Packages & Schedule */}
             <Card className="bg-slate-900/40 border-white/10">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between text-white">
                        <span>Packages & Schedule</span>
                        <Button variant="ghost" size="sm"><Edit className="mr-2"/>Edit</Button>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Package className="text-primary"/>
                        <div>
                            <p className="text-xs text-slate-400">Deliverables</p>
                            <p className="text-white font-bold">Custom packages defined for each tier</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Calendar className="text-primary"/>
                        <div>
                            <p className="text-xs text-slate-400">Timeline</p>
                            <p className="text-white font-bold">1st July 2024 - 31st July 2024</p>
                        </div>
                    </div>
                     {sendProducts && (
                        <div className="flex items-center gap-3 text-amber-400 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                            <Check />
                            <p className="text-sm font-bold">Physical products will be sent.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>

        {/* Right Column: Summary */}
        <div className="space-y-8">
            <Card className="bg-slate-900/40 border-white/10 sticky top-28">
                <CardHeader>
                    <CardTitle className="text-white">Launch Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between py-3 border-b border-white/10">
                        <div className="flex items-center gap-3"><Users className="text-slate-400" /> <span className="text-slate-300">Total Influencers</span></div>
                        <span className="font-bold text-white text-lg">{influencers.length}</span>
                    </div>
                     <div className="flex items-center justify-between py-3 border-b border-white/10">
                        <div className="flex items-center gap-3"><DollarSign className="text-slate-400" /> <span className="text-slate-300">Est. Total Cost</span></div>
                        <span className="font-bold text-white text-lg">{formatCurrency(totalCost)}</span>
                    </div>
                    <div className="pt-4">
                         <div className="flex -space-x-2 justify-center mb-2">
                            {influencers.slice(0, 7).map((inf: Influencer) => (
                                <Image key={inf.id} src={inf.image} alt={inf.name} width={32} height={32} className="w-8 h-8 rounded-full border-2 border-slate-800 object-cover"/>
                            ))}
                         </div>
                         <p className="text-center text-xs text-slate-500">
                             {influencers.length > 7 && `+${influencers.length - 7} more`}
                         </p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
