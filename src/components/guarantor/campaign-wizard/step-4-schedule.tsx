"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Calendar as CalendarIcon, Package, Plane } from 'lucide-react';
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";


type StepProps = {
  data: any;
  updateData: (data: any) => void;
};

export default function Step4ScheduleAndLogistics({ data, updateData }: StepProps) {
  const [date, setDate] = useState<Date>();

  const handleSendProductsChange = (checked: boolean) => {
    updateData({ sendProducts: checked });
  };
  
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">Schedule & Logistics</h2>
        <p className="text-slate-400 mt-2 max-w-2xl mx-auto">
          Set the timeline for your campaign and manage physical product delivery if applicable.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Card className="bg-slate-900/40 border-white/10">
          <CardHeader>
            <div className="flex items-center gap-3">
                <CalendarIcon className="w-6 h-6 text-primary" />
                <CardTitle>Campaign Timeline</CardTitle>
            </div>
            <CardDescription>Select the start and end dates for your campaign posts.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
             <Calendar
                mode="range"
                // selected={date}
                // onSelect={setDate}
                className="p-0"
                classNames={{
                    month: "space-y-4 w-full",
                    table: "w-full",
                    row: "flex w-full mt-2 justify-between",
                }}
            />
          </CardContent>
        </Card>

        <Card className="bg-slate-900/40 border-white/10">
          <CardHeader>
             <div className="flex items-center gap-3">
                <Package className="w-6 h-6 text-primary" />
                <CardTitle>Product Logistics</CardTitle>
            </div>
            <CardDescription>Are you sending physical products to influencers?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-4 rounded-md border border-white/10 p-4">
              <Plane />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none text-white">
                  Send physical products
                </p>
                <p className="text-sm text-muted-foreground">
                  Enable if your campaign requires influencers to have a physical product.
                </p>
              </div>
              <Switch
                checked={data.sendProducts}
                onCheckedChange={handleSendProductsChange}
              />
            </div>
            {data.sendProducts && (
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-primary-foreground">
                    <p className="text-sm font-bold text-primary">Logistics Coordination</p>
                    <p className="text-xs text-primary/80 mt-1">
                        After launch, you'll be prompted to provide shipping details for each influencer. Product delivery time will be factored into the campaign schedule.
                    </p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
