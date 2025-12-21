
import { Check, User, Tv, Newspaper, Megaphone, Gauge } from "lucide-react";

export const PACKAGES = {
    LAUNCH: {
        name: "Launch",
        price: "180,000",
        description: "Perfect for new product launches and building initial buzz across key digital channels.",
        bestFor: "New Products & Startups",
        features: [
            { category: 'Influencer Marketing', text: "Curated squad of 2 Micro-Influencers", icon: User },
            { category: 'Influencer Marketing', text: "Co-ordinated posting schedule", icon: User },
            { category: 'Digital Advertising', text: "Managed Meta Ads (KES 50k budget)", icon: Megaphone },
            { category: 'Digital Advertising', text: "Content amplification", icon: Megaphone },
            { category: 'Creative & Production', text: "Guarantor Creative Team", icon: Gauge },
        ],
        isFeatured: false,
    },
    GROWTH: {
        name: "Growth",
        price: "650,000",
        description: "Scale your reach and drive significant market penetration with a multi-channel approach.",
        bestFor: "Market Expansion",
        features: [
            { category: 'Influencer Marketing', text: "1 Macro-Influencer & 4 Micro-Influencers", icon: User },
            { category: 'Digital Advertising', text: "Managed Meta & Google Ads (KES 200k budget)", icon: Megaphone },
            { category: 'Traditional Media', text: "1 Digital Billboard (Nairobi)", icon: Tv },
            { category: 'Creative & Production', text: "Full Guarantor Creative Team", icon: Gauge },
            { category: 'Strategy & Reporting', text: "Bi-weekly performance reports", icon: Newspaper },
        ],
        isFeatured: true,
    },
    DOMINATE: {
        name: "Dominate",
        price: "2,500,000",
        description: "Achieve market leadership with an omnipresent campaign that captures mainstream attention.",
        bestFor: "Total Market Leadership",
        features: [
            { category: 'Influencer Marketing', text: "1 Celebrity Influencer & 3 Macro-Influencers", icon: User },
            { category: 'Digital Advertising', text: "Multi-platform Ads (KES 1M budget)", icon: Megaphone },
            { category: 'Traditional Media', text: "National TV Ad Slot (Primetime)", icon: Tv },
            { category: 'Traditional Media', text: "Daily Nation Full-Page Print Ad", icon: Newspaper },
            { category: 'Creative & Production', text: "Dedicated Guarantor Creative Team", icon: Gauge },
            { category: 'Strategy & Reporting', text: "Real-time analytics dashboard", icon: Newspaper },
        ],
        isFeatured: false,
    },
};

export type PackageName = keyof typeof PACKAGES;
export const PACKAGE_ORDER: PackageName[] = ["LAUNCH", "GROWTH", "DOMINATE"];

export const CUSTOMIZABLE_ITEMS = [
    { category: 'Influencer Marketing', name: 'Nano-Influencer Squad (5)', price: 25000 },
    { category: 'Influencer Marketing', name: 'Micro-Influencer', price: 40000 },
    { category: 'Influencer Marketing', name: 'Macro-Influencer', price: 150000 },
    { category: 'Influencer Marketing', name: 'Celebrity Feature', price: 1000000 },
    { category: 'Digital Advertising', name: 'Meta Ads Campaign (KES 100k)', price: 120000 },
    { category: 'Digital Advertising', name: 'Google Ads Campaign (KES 100k)', price: 125000 },
    { category: 'Digital Advertising', name: 'TikTok Ads Campaign (KES 100k)', price: 115000 },
    { category: 'Traditional Media', name: 'Digital Billboard (1 week)', price: 300000 },
    { category: 'Traditional Media', name: 'Radio Spot Campaign', price: 250000 },
    { category: 'Traditional Media', name: 'Newspaper Half-Page', price: 400000 },
    { category: 'Creative & Production', name: 'Professional Photoshoot', price: 150000 },
    { category: 'Creative & Production', name: 'High-Fidelity Video Ad (30s)', price: 350000 },
];

    