
"use client";
import { useState } from 'react';

import Background from '@/components/guarantor/background';
import Header from '@/components/guarantor/header';
import Footer from '@/components/guarantor/footer';
import PackagesView from '@/components/guarantor/packages-view';

export default function PackagesPage() {
    const [activeTab, setActiveTab] = useState('packages');

    return (
        <div className="flex flex-col min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-primary/30 selection:text-primary-foreground">
        <Background />
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="flex-grow">
            <PackagesView />
        </div>

        <Footer />
        </div>
    );
}
