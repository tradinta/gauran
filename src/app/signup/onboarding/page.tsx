
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Instagram, Loader2, Facebook, Twitter, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Background from '@/components/guarantor/background';
import PlatformIcon from '@/components/guarantor/platform-icon';


const SOCIAL_PLATFORMS = [
    { name: 'TikTok', icon: <PlatformIcon platform="tiktok" />, handle: '@username' },
    { name: 'Instagram', icon: <Instagram />, handle: '@username' },
    { name: 'Twitter / X', icon: <Twitter />, handle: '@username' },
    { name: 'YouTube', icon: <Video />, handle: '@username' },
    { name: 'Facebook', icon: <Facebook />, handle: '@username' },
]


export default function OnboardingPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      // On success, redirect to dashboard
      window.location.href = '/influencer/dashboard';
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Background />
      <Card className="w-full max-w-2xl bg-slate-900/40 border-white/10 backdrop-blur-xl z-10">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-white">Welcome to Guarantor!</CardTitle>
          <CardDescription>Let's set up your public profile. Connect your social accounts to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Connect Your Platforms</h3>
                <p className="text-sm text-slate-400">
                    Authenticate your social media accounts to verify your follower counts and allow us to pull basic performance metrics.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SOCIAL_PLATFORMS.map(platform => (
                        <Button key={platform.name} type="button" variant="outline" className="h-auto justify-start p-4 gap-4 bg-slate-800/50 hover:bg-slate-700/80 border-white/10 hover:text-white text-slate-300">
                           <div className="w-8 h-8 flex items-center justify-center">
                             {platform.icon}
                           </div>
                           <div className="text-left">
                                <p className="font-bold">{platform.name}</p>
                                <p className="text-xs text-slate-500">Not Connected</p>
                           </div>
                        </Button>
                    ))}
                </div>
            </div>
            
            <div className="flex justify-end pt-4">
                <Button type="submit" disabled={isLoading} className="font-bold">
                    {isLoading && <Loader2 className="mr-2 animate-spin" />}
                    {isLoading ? 'Finalizing...' : 'Complete Profile'}
                    <ArrowRight className="ml-2" />
                </Button>
            </div>
          </form>

          <div className="mt-6 text-center text-sm">
            <Link href="/influencer/dashboard" className="text-xs text-slate-500 hover:underline">
                Skip for now
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
