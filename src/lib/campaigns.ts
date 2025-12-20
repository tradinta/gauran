
import { TIERS } from './influencers';

export type Campaign = {
  id: string;
  brandName: string;
  campaignTitle: string;
  campaignGoal: string;
  coverImage: string;
  platforms: ('tiktok' | 'instagram' | 'twitter' | 'youtube' | 'facebook')[];
  eligibleTiers: (keyof typeof TIERS)[];
  compensation: string;
  status: 'New' | 'Accepting Applications' | 'In Progress' | 'Completed';
  applicants: number;
  slots: number;
};

export const OPEN_CAMPAIGNS: Campaign[] = [
  {
    id: 'scl-001',
    brandName: 'Soko Freshi',
    campaignTitle: 'Launch Our New Organic Juice Line',
    campaignGoal: 'Drive awareness and initial sales for our new line of organic, cold-pressed juices targeting health-conscious consumers in urban areas.',
    coverImage: 'https://images.unsplash.com/photo-1578873729-68931b6b4284?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    platforms: ['instagram', 'tiktok'],
    eligibleTiers: ['MICRO', 'NANO'],
    compensation: 'KES 5,000 - 15,000',
    status: 'New',
    applicants: 5,
    slots: 20,
  },
  {
    id: 'scl-002',
    brandName: 'Maasai Mara Connect',
    campaignTitle: 'The Ultimate Weekend Getaway',
    campaignGoal: 'Showcase our new luxury safari camp and drive bookings for the upcoming holiday season. Focus on adventure, luxury, and unique wildlife experiences.',
    coverImage: 'https://images.unsplash.com/photo-1534401835259-c491415c84a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    platforms: ['instagram', 'youtube'],
    eligibleTiers: ['MACRO', 'CELEB'],
    compensation: 'KES 80,000 - 250,000',
    status: 'Accepting Applications',
    applicants: 12,
    slots: 5,
  },
  {
    id: 'scl-003',
    brandName: 'TechNext KE',
    campaignTitle: 'Unbox the Future: The T1 Smartphone',
    campaignGoal: 'Generate buzz and pre-orders for our new flagship smartphone. We need authentic, feature-focused review content.',
    coverImage: 'https://images.unsplash.com/photo-1588822452436-5509b78822d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    platforms: ['youtube', 'twitter', 'tiktok'],
    eligibleTiers: ['MICRO', 'MACRO'],
    compensation: 'KES 25,000 - 70,000',
    status: 'Accepting Applications',
    applicants: 48,
    slots: 15,
  },
   {
    id: 'scl-004',
    brandName: 'Nairobi Fashion Week',
    campaignTitle: 'Street Style Story',
    campaignGoal: 'Capture the essence of Nairobi\'s street style during fashion week. We are looking for creative storytellers to highlight emerging trends.',
    coverImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    platforms: ['instagram'],
    eligibleTiers: ['NANO', 'MICRO'],
    compensation: 'KES 2,000 - 8,000',
    status: 'In Progress',
    applicants: 35,
    slots: 10,
  },
];
