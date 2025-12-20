'use server';

/**
 * @fileOverview An AI agent for generating campaign briefs for influencer campaigns.
 *
 * - generateCampaignBrief - A function that generates a campaign brief.
 * - CampaignBriefInput - The input type for the generateCampaignBrief function.
 * - CampaignBriefOutput - The return type for the generateCampaignBrief function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CampaignBriefInputSchema = z.object({
  companyInformation: z
    .string()
    .describe('Information about the company running the campaign.'),
  campaignGoal: z.string().describe('The goal of the influencer campaign.'),
  targetAudience: z.string().describe('The target audience for the campaign.'),
  industryData: z.string().optional().describe('Optional data about the industry.'),
  successfulCampaignExamples: z
    .string()
    .optional()
    .describe('Optional examples of past successful campaigns.'),
});
export type CampaignBriefInput = z.infer<typeof CampaignBriefInputSchema>;

const CampaignBriefOutputSchema = z.object({
  brief: z.string().describe('The generated campaign brief.'),
});
export type CampaignBriefOutput = z.infer<typeof CampaignBriefOutputSchema>;

export async function generateCampaignBrief(
  input: CampaignBriefInput
): Promise<CampaignBriefOutput> {
  return generateCampaignBriefFlow(input);
}

const campaignBriefPrompt = ai.definePrompt({
  name: 'campaignBriefPrompt',
  input: {schema: CampaignBriefInputSchema},
  output: {schema: CampaignBriefOutputSchema},
  prompt: `You are an expert marketing assistant helping to generate a campaign brief for an influencer campaign.

  Use the following information to create a detailed and effective campaign brief.

  Company Information: {{{companyInformation}}}
  Campaign Goal: {{{campaignGoal}}}
  Target Audience: {{{targetAudience}}}
  Industry Data: {{{industryData}}}
  Successful Campaign Examples: {{{successfulCampaignExamples}}}

  The campaign brief should be clear, concise, and actionable, providing influencers with all the necessary information to create compelling content.
  Include the key message, target audience, campaign objectives, content guidelines, and any relevant brand information.
  Make sure the generated campaign brief is creative and will stand out.
  The brief should be less than 500 words.
  `,
});

const generateCampaignBriefFlow = ai.defineFlow(
  {
    name: 'generateCampaignBriefFlow',
    inputSchema: CampaignBriefInputSchema,
    outputSchema: CampaignBriefOutputSchema,
  },
  async input => {
    const {output} = await campaignBriefPrompt(input);
    return output!;
  }
);
