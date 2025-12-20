
"use client";

import { useState, useEffect } from 'react';
import type { Influencer } from '@/lib/influencers';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import Step1ReviewSelection from './step-1-review';
import Step2CampaignBrief from './step-2-brief';
import Step3DefinePackages from './step-3-packages';
import Step4ScheduleAndLogistics from './step-4-schedule';
import Step5ReviewAndLaunch from './step-5-review';

interface CampaignWizardProps {
  initialInfluencers: Influencer[];
  onExit: () => void;
}

const STEPS = [
  { id: 'review', title: 'Target Influencers', component: Step1ReviewSelection },
  { id: 'brief', title: 'Campaign Brief', component: Step2CampaignBrief },
  { id: 'packages', title: 'Define Packages', component: Step3DefinePackages },
  { id: 'schedule', title: 'Schedule & Logistics', component: Step4ScheduleAndLogistics },
  { id: 'launch', title: 'Review & Launch', component: Step5ReviewAndLaunch },
];

export default function CampaignWizard({ initialInfluencers, onExit }: CampaignWizardProps) {
  const [step, setStep] = useState(0);
  const [campaignData, setCampaignData] = useState({
    influencers: initialInfluencers,
    targetTiers: [],
    name: '',
    goal: '',
    brief: '',
    assets: [],
    packages: {},
    schedule: {},
    sendProducts: false,
  });

  // Reset wizard if initial influencers change (e.g. starting a new campaign)
  useEffect(() => {
    setCampaignData(prev => ({
        ...prev,
        influencers: initialInfluencers,
        // Reset other fields if needed
    }));
  }, [initialInfluencers]);

  const updateCampaignData = (data: Partial<typeof campaignData>) => {
    setCampaignData(prev => ({ ...prev, ...data }));
  };
  
  const CurrentStepComponent = STEPS[step].component;

  const handleNext = () => setStep(prev => Math.min(prev + 1, STEPS.length - 1));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 0));

  const isNextDisabled = () => {
    const isDirectOutreach = campaignData.influencers.length > 0;
    // For open campaigns, we need at least one tier selected in step 1
    if (step === 0 && !isDirectOutreach && campaignData.targetTiers.length === 0) {
        return true;
    }
    // For all campaigns, name and brief are required in step 2
    if (step === 1 && (!campaignData.name || !campaignData.brief)) {
      return true;
    }
    return false;
  }

  const getWizardTitle = () => {
    return campaignData.influencers.length > 0
      ? 'Configure Direct Campaign'
      : 'Create Open Campaign';
  };

  const getWizardDescription = () => {
    return campaignData.influencers.length > 0
      ? `You are sending a direct offer to ${campaignData.influencers.length} selected influencer(s).`
      : 'You are creating a public campaign listing that influencers can apply to.';
  };

  return (
    <main className="relative pt-12 pb-24 px-6 max-w-7xl mx-auto z-10 w-full">
      <div className="mb-12">
        <Button variant="ghost" onClick={onExit} className="mb-4 text-slate-400 hover:text-white">
          <ArrowLeft className="mr-2" />
          {campaignData.influencers.length > 0 ? 'Back to Marketplace' : 'Back to Campaigns'}
        </Button>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight leading-tight">
          {getWizardTitle()}
        </h1>
        <p className="text-slate-400 max-w-2xl text-lg font-light">
          {getWizardDescription()}
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-4 md:gap-8 mb-12">
        {STEPS.map((s, index) => (
          <div key={s.id} className="flex items-center gap-2 md:gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                step > index ? 'bg-green-500 border-green-500' :
                step === index ? 'bg-primary border-primary' :
                'bg-slate-800 border-slate-700'
              }`}
            >
              {step > index ? <Check className="text-white" size={16} /> : <span className={`font-bold ${step === index ? 'text-white' : 'text-slate-500'}`}>{index + 1}</span>}
            </div>
            <span className={`text-xs md:text-sm font-bold hidden md:block ${
                step >= index ? 'text-white' : 'text-slate-500'
            }`}>
              {s.title}
            </span>
          </div>
        ))}
      </div>

      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
            <motion.div
                key={step}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
            >
                <CurrentStepComponent data={campaignData} updateData={updateCampaignData} />
            </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/50 backdrop-blur-xl border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <Button variant="outline" size="lg" onClick={handleBack} disabled={step === 0}>
                <ArrowLeft className="mr-2" />
                Back
            </Button>
            {step < STEPS.length - 1 ? (
                 <Button size="lg" onClick={handleNext} disabled={isNextDisabled()}>
                    Next Step <ArrowRight className="ml-2" />
                 </Button>
            ) : (
                <Button size="lg" className="bg-green-600 hover:bg-green-500 shadow-[0_0_20px_rgb(34,197,94,0.4)]">
                    Confirm & Launch <Send className="ml-2" />
                </Button>
            )}
        </div>
      </div>
    </main>
  );
}
