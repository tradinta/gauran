
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, Eye, EyeOff, Loader2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import Background from '@/components/guarantor/background';

export default function SignUpPage() {
  const [userType, setUserType] = useState<'client' | 'influencer'>('influencer');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      // On success, redirect to onboarding
      window.location.href = '/signup/onboarding';
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Background />
      <Card className="w-full max-w-md bg-slate-900/40 border-white/10 backdrop-blur-xl z-10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-white">Create an Account</CardTitle>
          <CardDescription>Join Guarantor to connect with brands and creators.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2 mb-6 bg-slate-800/50 p-1 rounded-lg border border-white/5">
            <button
              onClick={() => setUserType('influencer')}
              className={cn(
                'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                userType === 'influencer' ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5'
              )}
            >
              I'm an Influencer
            </button>
            <button
              onClick={() => setUserType('client')}
              className={cn(
                'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                userType === 'client' ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5'
              )}
            >
              I'm a Client
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <Input id="name" placeholder="Jemo the Don" required className="pl-9 bg-slate-900/70 border-white/10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
               <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <Input id="email" type="email" placeholder="hello@guarantor.co.ke" required className="pl-9 bg-slate-900/70 border-white/10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                 <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                <Input id="password" type={showPassword ? 'text' : 'password'} required className="pr-10 bg-slate-900/70 border-white/10" />
              </div>
            </div>
            <Button type="submit" disabled={isLoading} className="w-full font-bold">
              {isLoading && <Loader2 className="mr-2 animate-spin" />}
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <p className="text-slate-400">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Log In
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
