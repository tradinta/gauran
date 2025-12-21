
import { Check } from "lucide-react";

export const PACKAGES = {
    LAUNCH: {
        name: "Launch",
        price: "180,000",
        description: "Perfect for new product launches and building initial buzz.",
        features: [
            { text: "2 Micro-Influencers", icon: Check },
            { text: "4 Nano-Influencers", icon: Check },
            { text: "Guarantor Creative Team", icon: Check },
            { text: "Managed Meta Ads (KES 50k budget)", icon: Check },
        ],
        isFeatured: false,
    },
    GROWTH: {
        name: "Growth",
        price: "650,000",
        description: "Scale your reach and drive significant market penetration.",
        features: [
            { text: "1 Macro-Influencer", icon: Check },
            { text: "4 Micro-Influencers", icon: Check },
            { text: "Full Guarantor Creative Team", icon: Check },
            { text: "Managed Meta & Google Ads (KES 200k budget)", icon: Check },
            { text: "1 Digital Billboard (Nairobi)", icon: Check },
        ],
        isFeatured: true,
    },
    DOMINATE: {
        name: "Dominate",
        price: "2,500,000",
        description: "Achieve market leadership with an omnipresent campaign.",
        features: [
            { text: "1 Celebrity Influencer", icon: Check },
            { text: "3 Macro-Influencers", icon: Check },
            { text: "Dedicated Guarantor Creative Team", icon: Check },
            { text: "Managed Multi-platform Ads (KES 1M budget)", icon: Check },
            { text: "National TV Ad Slot (Primetime)", icon: Check },
            { text: "Daily Nation Full-Page Print Ad", icon: Check },
        ],
        isFeatured: false,
    },
};

export type PackageName = keyof typeof PACKAGES;

export const PACKAGE_ORDER: PackageName[] = ["LAUNCH", "GROWTH", "DOMINATE"];
