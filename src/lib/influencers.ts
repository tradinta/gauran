import placeholderData from './placeholder-images.json';

const imageUrls = Object.fromEntries(placeholderData.placeholderImages.map(p => [p.id, p.imageUrl]));

export const TIERS = {
  NANO: { label: 'Nano', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  MICRO: { label: 'Micro', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  MACRO: { label: 'Macro', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  CELEB: { label: 'Celebrity', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' }
} as const;

export type Tier = keyof typeof TIERS;

export type Influencer = {
  id: number;
  name: string;
  handle: string;
  tier: Tier;
  category: string;
  followers: string;
  engagement: string;
  reliability: string;
  image: string;
  platforms: ('tiktok' | 'instagram' | 'twitter' | 'youtube' | 'facebook')[];
  rateCard: {
    story: string;
    post: string;
    reel: string;
  };
  bio: string;
  recentWork: string[];
};

export const INFLUENCERS: Influencer[] = [
  {
    id: 1,
    name: "Jemo the Don",
    handle: "@jemodon_official",
    tier: "CELEB",
    category: "Lifestyle & Music",
    followers: "2.4M",
    engagement: "4.2%",
    reliability: "99%",
    image: imageUrls['influencer-1'],
    platforms: ['tiktok', 'instagram', 'twitter'],
    rateCard: {
      story: "KES 50,000",
      post: "KES 120,000",
      reel: "KES 180,000"
    },
    bio: "Top charting artist and lifestyle icon. Massive reach for brand awareness campaigns.",
    recentWork: ["Coca Cola Summer", "Safaricom 5G"]
  },
  {
    id: 2,
    name: "Nadia Fitness",
    handle: "@fitwithnadia",
    tier: "MACRO",
    category: "Health & Wellness",
    followers: "450K",
    engagement: "8.5%",
    reliability: "96%",
    image: imageUrls['influencer-2'],
    platforms: ['instagram', 'tiktok'],
    rateCard: {
      story: "KES 15,000",
      post: "KES 45,000",
      reel: "KES 60,000"
    },
    bio: "Certified trainer. High trust audience. Perfect for product demos and fitness challenges.",
    recentWork: ["Nike Run Club", "Dove Self-Esteem"]
  },
  {
    id: 3,
    name: "Tech Trev",
    handle: "@trev_reviews",
    tier: "MICRO",
    category: "Tech & Gadgets",
    followers: "45K",
    engagement: "12.1%",
    reliability: "100%",
    image: imageUrls['influencer-3'],
    platforms: ['youtube', 'twitter', 'tiktok'],
    rateCard: {
      story: "KES 5,000",
      post: "KES 12,000",
      reel: "KES 18,000"
    },
    bio: "Deep dive tech reviews. Audience buys what he recommends. High conversion.",
    recentWork: ["Samsung Fold Launch", "Anker Chargers"]
  },
  {
    id: 4,
    name: "Mama Mboga Gourmet",
    handle: "@kitchen_secrets_ke",
    tier: "NANO",
    category: "Food & Home",
    followers: "8.5K",
    engagement: "18.4%",
    reliability: "98%",
    image: imageUrls['influencer-4'],
    platforms: ['instagram', 'tiktok'],
    rateCard: {
      story: "KES 1,500",
      post: "KES 3,500",
      reel: "KES 5,000"
    },
    bio: "Hyper-local food content. Extremely loyal community. Best for local activation.",
    recentWork: ["Unga Wa Dola", "Blueband"]
  },
  {
    id: 5,
    name: "Sheng Talk",
    handle: "@shengtalk_daily",
    tier: "MICRO",
    category: "Culture & Comedy",
    followers: "88K",
    engagement: "9.2%",
    reliability: "94%",
    image: imageUrls['influencer-5'],
    platforms: ['tiktok', 'twitter'],
    rateCard: {
      story: "KES 4,000",
      post: "KES 10,000",
      reel: "KES 15,000"
    },
    bio: "Viral skits and street culture. Great for mass market penetration.",
    recentWork: ["Odibets", "KCB Bank"]
  },
  {
    id: 6,
    name: "Eco Wanjiku",
    handle: "@wanjiku_greens",
    tier: "NANO",
    category: "Sustainability",
    followers: "5.2K",
    engagement: "22%",
    reliability: "100%",
    image: imageUrls['influencer-6'],
    platforms: ['instagram'],
    rateCard: {
      story: "KES 1,200",
      post: "KES 3,000",
      reel: "KES 4,500"
    },
    bio: "Niche sustainability focus. Audience is highly educated and eco-conscious.",
    recentWork: ["Total Energies Solar", "Kenya Forest Service"]
  }
];
