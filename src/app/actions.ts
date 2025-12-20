'use server';

import {
  generateCampaignBrief,
  type CampaignBriefInput,
} from '@/ai/flows/campaign-brief-generator';

export async function createCampaignBrief(
  input: CampaignBriefInput
): Promise<{ brief: string } | { error: string }> {
  try {
    const result = await generateCampaignBrief(input);
    if (!result || !result.brief) {
      return { error: 'Failed to generate a valid campaign brief. The AI model returned an unexpected response.' };
    }
    return { brief: result.brief };
  } catch (error) {
    console.error('Error generating campaign brief:', error);
    return { error: 'An unexpected error occurred while generating the campaign brief. Please try again later.' };
  }
}
