"use client";

import { useState, useTransition, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createCampaignBrief } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2, Paperclip } from 'lucide-react';

const CampaignBriefSchema = z.object({
  name: z.string().min(3, "Campaign name must be at least 3 characters."),
  goal: z.string().min(10, 'Please describe the campaign goal in more detail.'),
  companyInformation: z.string().min(10, 'Please provide more details about your company.'),
  targetAudience: z.string().min(10, 'Please describe the target audience in more detail.'),
});

type CampaignBriefFormValues = z.infer<typeof CampaignBriefSchema>;

type StepProps = {
  data: {
    name: string;
    goal: string;
    brief: string;
  };
  updateData: (data: { name: string; goal: string; brief: string; }) => void;
};

export default function Step2CampaignBrief({ data, updateData }: StepProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<CampaignBriefFormValues>({
    resolver: zodResolver(CampaignBriefSchema),
    defaultValues: {
      name: data.name || '',
      goal: data.goal || '',
      companyInformation: '',
      targetAudience: '',
    },
  });
  
  // Update parent state when form changes
  useEffect(() => {
    const subscription = form.watch((value) => {
      updateData({
        name: value.name || '',
        goal: value.goal || '',
        brief: data.brief, // Don't overwrite generated brief with form watching
      });
    });
    return () => subscription.unsubscribe();
  }, [form.watch, updateData, data.brief]);


  const handleGenerateBrief = () => {
    const values = form.getValues();
    const { companyInformation, campaignGoal, targetAudience } = {
        companyInformation: values.companyInformation,
        campaignGoal: values.goal,
        targetAudience: values.targetAudience
    };
    
    if(!companyInformation || !campaignGoal || !targetAudience) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out Company Info, Goal, and Audience to generate a brief.",
        });
        return;
    }

    startTransition(async () => {
      const result = await createCampaignBrief({companyInformation, campaignGoal, targetAudience});
      if ('error' in result) {
        toast({
          variant: 'destructive',
          title: 'Generation Failed',
          description: result.error,
        });
      } else {
        updateData({ name: values.name, goal: values.goal, brief: result.brief });
        toast({
            title: "Brief Generated!",
            description: "The campaign brief has been populated.",
        })
      }
    });
  };

  return (
    <div className="space-y-8">
       <div className="text-center">
            <h2 className="text-3xl font-bold text-white">Campaign Brief</h2>
            <p className="text-slate-400 mt-2 max-w-2xl mx-auto">Define the core details of your campaign. Use the AI assistant to generate a detailed brief for your influencers.</p>
        </div>
        <Form {...form}>
            <div className="grid md:grid-cols-2 gap-8">
                <Card className="bg-slate-900/40 border-white/10">
                    <CardContent className="pt-6 space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-slate-300">Campaign Name</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g., 'Summer Refresh Launch'" {...field} className="bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="goal"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-slate-300">Primary Campaign Goal</FormLabel>
                                <FormControl>
                                <Textarea placeholder="What is the main objective? e.g., Drive sales for our new product, increase brand awareness among Gen Z." {...field} className="bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <div>
                            <h3 className="text-sm font-bold text-slate-300 mb-4">AI Brief Assistant</h3>
                            <div className="space-y-4 p-4 bg-slate-950/50 rounded-xl border border-white/10">
                                <FormField
                                    control={form.control}
                                    name="companyInformation"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs">Company/Product Info</FormLabel>
                                        <FormControl>
                                        <Textarea placeholder="Describe your company, brand values, and what you're promoting." {...field} className="bg-slate-900/70 border-white/10 text-xs"/>
                                        </FormControl>
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="targetAudience"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs">Target Audience</FormLabel>
                                        <FormControl>
                                        <Input placeholder="e.g., Gen Z in urban areas, tech enthusiasts" {...field} className="bg-slate-900/70 border-white/10 text-xs"/>
                                        </FormControl>
                                    </FormItem>
                                    )}
                                />
                                <Button type="button" onClick={handleGenerateBrief} disabled={isPending} className="w-full">
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                                    Generate Brief
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <div className="space-y-8">
                    <Card className="bg-slate-900/40 border-white/10">
                        <CardContent className="pt-6">
                            <FormLabel className="text-slate-300">Generated Brief & Talking Points</FormLabel>
                            <Textarea
                                placeholder="Click 'Generate Brief' to create talking points, do's, and don'ts for your influencers here..."
                                value={data.brief || ''}
                                onChange={(e) => updateData({ ...data, brief: e.target.value })}
                                className="mt-2 bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white min-h-[250px]"
                            />
                        </CardContent>
                    </Card>
                     <Card className="bg-slate-900/40 border-white/10">
                        <CardContent className="pt-6">
                             <FormLabel className="text-slate-300">Campaign Assets & Materials</FormLabel>
                              <div className="mt-2 flex items-center justify-center w-full">
                                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-700 border-dashed rounded-lg cursor-pointer bg-slate-900/70 hover:bg-slate-800/60">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <Paperclip className="w-8 h-8 mb-3 text-slate-500" />
                                        <p className="mb-2 text-sm text-slate-500"><span className="font-semibold text-slate-400">Click to upload</span> or drag and drop</p>
                                        <p className="text-xs text-slate-600">Logos, product images, brand guidelines</p>
                                    </div>
                                    <input id="dropzone-file" type="file" className="hidden" multiple />
                                </label>
                            </div> 
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Form>
    </div>
  );
}
