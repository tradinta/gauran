
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { PACKAGES, PACKAGE_ORDER, CUSTOMIZABLE_ITEMS } from '@/lib/packages';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus, Minus, ArrowRight, User, Tv, Newspaper, Megaphone, Gauge, ShoppingCart, Calendar } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const categoryIcons = {
  'Influencer Marketing': User,
  'Digital Advertising': Megaphone,
  'Traditional Media': Tv,
  'Creative & Production': Gauge,
  'Strategy & Reporting': Newspaper,
};

const PackageCard = ({
  pkg,
  isFeatured,
  index,
}: {
  pkg: typeof PACKAGES[keyof typeof PACKAGES];
  isFeatured: boolean;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0, transition: { delay: index * 0.1 } }}
      className="h-full"
    >
      <Card
        className={cn(
          "h-full flex flex-col bg-slate-900/40 border-white/10 transition-all duration-300 relative group",
          isFeatured ? "border-primary/50 scale-105 shadow-2xl shadow-primary/10" : "hover:border-white/20 hover:-translate-y-2"
        )}
      >
        {isFeatured && (
          <div className="absolute -top-3 right-6 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
            Most Popular
          </div>
        )}
        <CardHeader className="pt-8 text-center">
          <p className={cn("text-sm font-bold mb-2", isFeatured ? "text-primary" : "text-slate-400")}>{pkg.bestFor}</p>
          <CardTitle className={cn("text-3xl font-black mb-2 tracking-tight", isFeatured ? "text-white" : "text-white")}>{pkg.name}</CardTitle>
          <CardDescription className="px-4">{pkg.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 space-y-6 pt-0">
          <div className="text-center my-6">
            <span className="text-5xl font-black text-white tracking-tight">KES {pkg.price}</span>
            <span className="text-slate-500">/campaign</span>
          </div>

          <div className="space-y-4">
            {Object.entries(
                pkg.features.reduce((acc, feature) => {
                    if (!acc[feature.category]) {
                        acc[feature.category] = [];
                    }
                    acc[feature.category].push(feature);
                    return acc;
                }, {} as Record<string, typeof pkg.features>)
            ).map(([category, features]) => {
                const Icon = categoryIcons[category as keyof typeof categoryIcons];
                return (
                    <div key={category}>
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                           {Icon && <Icon size={14} />} {category}
                        </h4>
                        <ul className="space-y-2 text-slate-300">
                        {features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                             <div className={cn("w-4 h-4 mt-1 rounded-full flex items-center justify-center shrink-0", isFeatured ? "bg-primary/20 text-primary" : "bg-white/10 text-white")}>
                               <Check size={10} />
                            </div>
                            <span className="text-sm">{feature.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                )
            })}
            </div>
        </CardContent>
        <CardFooter className="p-6">
          <Button size="lg" variant={isFeatured ? 'default' : 'secondary'} className={cn("w-full font-bold")}>
            Select Package <ArrowRight className="ml-2" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

const formatCurrency = (val: number) => new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', minimumFractionDigits: 0 }).format(val);

export default function PackagesView() {
  const [customItems, setCustomItems] = useState<Record<string, number>>({});

  const handleItemChange = (name: string, newCount: number) => {
    setCustomItems(prev => ({ ...prev, [name]: Math.max(0, newCount) }));
  };

  const totalCustomPrice = Object.entries(customItems).reduce((acc, [name, count]) => {
      const item = CUSTOMIZABLE_ITEMS.find(i => i.name === name);
      return acc + (item ? item.price * count : 0);
  }, 0);

  return (
    <main className="relative pt-32 pb-24 px-6 max-w-7xl mx-auto z-10">
      <div className="text-center mb-16">
         <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
          Guaranteed Growth Packages
        </h1>
        <p className="text-slate-400 max-w-3xl mx-auto text-xl font-light">
          Go beyond influencers. Launch comprehensive, multi-channel campaigns managed by our team of experts for one transparent price.
        </p>
         <div className="mt-8 flex justify-center items-center gap-4">
            <Button size="lg">Get Started</Button>
            <Button size="lg" variant="outline" className="bg-transparent border-slate-700 hover:bg-slate-800 hover:text-white">
                <Calendar className="mr-2" />
                Book a Free Consultation
            </Button>
        </div>
      </div>
      
       <div className="text-center my-24">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Trusted by Leading Brands</h3>
        <div className="mt-6 flex justify-center items-center gap-10 grayscale opacity-60">
            <p className="font-bold text-2xl text-slate-300">Safaricom</p>
            <p className="font-bold text-2xl text-slate-300">Java House</p>
            <p className="font-bold text-2xl text-slate-300">KCB</p>
            <p className="font-bold text-2xl text-slate-300">EABL</p>
            <p className="font-bold text-2xl text-slate-300">Absa</p>
        </div>
       </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
        {PACKAGE_ORDER.map((pkgName, index) => {
          const pkg = PACKAGES[pkgName];
          return (
            <PackageCard key={pkg.name} pkg={pkg} isFeatured={pkg.isFeatured} index={index} />
          );
        })}
      </div>
       <div className="mt-24 text-center relative py-16 px-8 rounded-3xl bg-slate-900/30 border border-white/10 overflow-hidden">
            <div className="absolute -inset-px bg-gradient-to-br from-primary/10 via-transparent to-purple-600/10 blur-xl -z-10" />
            <h2 className="text-4xl font-black text-white mb-4">Build Your Own Campaign</h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-10">
                Mix and match services to create the perfect campaign for your specific goals and budget. Your dedicated campaign manager will help you optimize your selection.
            </p>
            
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                {/* Items selection */}
                <div className="space-y-6">
                    {Object.entries(CUSTOMIZABLE_ITEMS.reduce((acc, item) => {
                        if (!acc[item.category]) acc[item.category] = [];
                        acc[item.category].push(item);
                        return acc;
                    }, {} as Record<string, typeof CUSTOMIZABLE_ITEMS>)).map(([category, items]) => {
                        const Icon = categoryIcons[category as keyof typeof categoryIcons];
                        return (
                             <div key={category}>
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-3">
                                    {Icon && <Icon size={14} />} {category}
                                </h4>
                                <div className="space-y-2">
                                {items.map(item => {
                                    const count = customItems[item.name] || 0;
                                    return (
                                        <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 border border-white/5">
                                            <div>
                                                <p className="text-white font-medium text-sm">{item.name}</p>
                                                <p className="text-xs text-slate-500">{formatCurrency(item.price)}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Button size="icon" variant="outline" className="h-7 w-7 bg-slate-900" onClick={() => handleItemChange(item.name, count - 1)} disabled={count === 0}>
                                                    <Minus size={14} />
                                                </Button>
                                                <span className="w-6 text-center font-bold text-white">{count}</span>
                                                <Button size="icon" variant="outline" className="h-7 w-7 bg-slate-900" onClick={() => handleItemChange(item.name, count + 1)}>
                                                    <Plus size={14} />
                                                </Button>
                                            </div>
                                        </div>
                                    )
                                })}
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Summary */}
                <div className="sticky top-28">
                    <Card className="bg-slate-950/70 border-white/10 backdrop-blur-xl">
                        <CardHeader>
                            <CardTitle className="text-white flex items-center gap-2">
                                <ShoppingCart size={20} className="text-primary"/> Your Custom Package
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {Object.values(customItems).every(v => v === 0) ? (
                                <div className="text-center py-10">
                                    <p className="text-slate-500">Add items to see your summary.</p>
                                </div>
                            ) : (
                                <div className="space-y-2 max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                                    {Object.entries(customItems).map(([name, count]) => {
                                        if (count === 0) return null;
                                        const item = CUSTOMIZABLE_ITEMS.find(i => i.name === name);
                                        return (
                                            <div key={name} className="flex justify-between items-center text-sm">
                                                <p className="text-slate-300">{count}x {name}</p>
                                                <p className="text-white font-mono">{formatCurrency((item?.price || 0) * count)}</p>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </CardContent>
                        {totalCustomPrice > 0 && (
                            <CardFooter className="flex flex-col items-stretch gap-4 pt-4 border-t border-white/10">
                                <div className="flex justify-between items-baseline">
                                    <p className="text-lg font-bold text-white">Total Estimate</p>
                                    <p className="text-3xl font-black text-primary tracking-tight">{formatCurrency(totalCustomPrice)}</p>
                                </div>
                                <Button size="lg" className="font-bold">
                                    Request a Quote <ArrowRight className="ml-2" />
                                </Button>
                            </CardFooter>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    </main>
  );
}

    