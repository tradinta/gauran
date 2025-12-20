"use client";

import { useState, useTransition } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createCampaignBrief } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

const CampaignBriefSchema = z.object({
  companyInformation: z.string().min(10, 'Please provide more details about your company.'),
  campaignGoal: z.string().min(10, 'Please describe the campaign goal in more detail.'),
  targetAudience: z.string().min(10, 'Please describe the target audience in more detail.'),
  industryData: z.string().optional(),
  successfulCampaignExamples: z.string().optional(),
});

type CampaignBriefFormValues = z.infer<typeof CampaignBriefSchema>;

export default function CampaignBriefForm() {
  const [isPending, startTransition] = useTransition();
  const [generatedBrief, setGeneratedBrief] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<CampaignBriefFormValues>({
    resolver: zodResolver(CampaignBriefSchema),
    defaultValues: {
      companyInformation: '',
      campaignGoal: '',
      targetAudience: '',
      industryData: '',
      successfulCampaignExamples: '',
    },
  });

  const onSubmit: SubmitHandler<CampaignBriefFormValues> = (data) => {
    startTransition(async () => {
      setGeneratedBrief(null);
      const result = await createCampaignBrief(data);
      if ('error' in result) {
        toast({
          variant: 'destructive',
          title: 'Generation Failed',
          description: result.error,
        });
      } else {
        setGeneratedBrief(result.brief);
      }
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <Card className="bg-slate-900/40 border-white/10">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Wand2 className="w-5 h-5 text-primary" />
            </div>
            <CardTitle className="text-white">Campaign Brief Generator</CardTitle>
          </div>
          <CardDescription>
            Fill in the details below and let our AI assistant craft a compelling campaign brief for you.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="companyInformation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-300">Company Information</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your company, brand values, and products." {...field} className="bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="campaignGoal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-300">Campaign Goal</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Increase brand awareness, drive app installs" {...field} className="bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-300">Target Audience</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Gen Z in urban areas, tech enthusiasts" {...field} className="bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="industryData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-300">Industry Data (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Any relevant industry trends or data points." {...field} className="bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="successfulCampaignExamples"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-300">Past Campaign Examples (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Links or descriptions of campaigns you liked." {...field} className="bg-slate-900/70 border-white/10 focus:border-primary/50 focus:ring-primary/50 text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isPending} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Brief
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      <div className="relative">
        <Card className="sticky top-28 bg-slate-950/50 border-white/10 h-auto min-h-[500px] flex flex-col">
          <CardHeader>
            <CardTitle className="text-white">Generated Brief</CardTitle>
            <CardDescription>Review the AI-generated brief below. You can copy and edit it as needed.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            {isPending && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-slate-400 space-y-3">
                  <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                  <p>Generating your campaign brief...</p>
                </div>
              </div>
            )}
            {generatedBrief && (
              <div className="prose prose-invert prose-sm max-w-none text-slate-300 whitespace-pre-wrap font-body leading-relaxed">
                {generatedBrief}
              </div>
            )}
            {!isPending && !generatedBrief && (
              <div className="flex items-center justify-center h-full">
                <p className="text-slate-500">Your generated brief will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
