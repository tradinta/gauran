'use client';

import React from 'react';
import {
  User,
  Building,
  Mail,
  Lock,
  Bell,
  CreditCard,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import Image from 'next/image';

const SettingsRow = ({ icon, title, description, children } : { icon: React.ElementType, title: string, description: string, children: React.ReactNode }) => (
    <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start py-6">
        <div className="flex items-center gap-4 text-slate-400 w-full md:w-1/3">
            {React.createElement(icon, {className: "w-5 h-5 shrink-0"})}
            <div className="flex-1">
                <h4 className="font-bold text-white">{title}</h4>
                <p className="text-xs">{description}</p>
            </div>
        </div>
        <div className="w-full md:w-2/3">
            {children}
        </div>
    </div>
);


export default function DashboardSettingsPage() {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="text-sm text-slate-400">
          Manage your account and notification preferences.
        </p>
      </div>

      <Card className="bg-slate-900/40 border-white/5">
        <CardContent className="divide-y divide-white/5">
            <SettingsRow icon={User} title="Profile" description="Your personal information.">
                <div className="flex items-center gap-4">
                    <Image src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" width={56} height={56} alt="profile" className="w-14 h-14 rounded-full object-cover"/>
                    <div className="grid grid-cols-2 gap-4 flex-1">
                        <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input id="firstName" defaultValue="Alex" className="bg-slate-800/50 border-white/10 mt-1"/>
                        </div>
                        <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input id="lastName" defaultValue="K." className="bg-slate-800/50 border-white/10 mt-1"/>
                        </div>
                    </div>
                </div>
            </SettingsRow>
             <SettingsRow icon={Building} title="Company" description="Your company details.">
                <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input id="companyName" defaultValue="Vooma Inc." className="bg-slate-800/50 border-white/10 mt-1"/>
                </div>
            </SettingsRow>
            <SettingsRow icon={Mail} title="Email Address" description="Used for login and notifications.">
                <Input defaultValue="alex.k@vooma.co.ke" disabled className="bg-slate-800/50 border-white/10"/>
            </SettingsRow>
            <SettingsRow icon={Lock} title="Password" description="Manage your password.">
                <Button variant="outline" className="bg-slate-800 border-white/10">Change Password</Button>
            </SettingsRow>
             <SettingsRow icon={Bell} title="Notifications" description="How you receive alerts.">
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                        <Label htmlFor="campaign-updates" className="text-sm text-slate-300">Campaign Updates</Label>
                        <Switch id="campaign-updates" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                        <Label htmlFor="message-alerts" className="text-sm text-slate-300">New Messages</Label>
                        <Switch id="message-alerts" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                        <Label htmlFor="newsletter" className="text-sm text-slate-300">Newsletter</Label>
                        <Switch id="newsletter" />
                    </div>
                </div>
            </SettingsRow>
            <SettingsRow icon={CreditCard} title="Billing" description="Manage payment methods.">
                <Button variant="outline" className="bg-slate-800 border-white/10">Manage Billing</Button>
            </SettingsRow>
        </CardContent>
      </Card>
      
      <div className="flex justify-end mt-8">
        <Button className="bg-indigo-600 hover:bg-indigo-500 text-white">Save Changes</Button>
      </div>
    </div>
  );
}
