
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { PACKAGES, PACKAGE_ORDER } from '@/lib/packages';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus, Minus, ArrowRight, User, Tv, Newspaper, Megaphone, Gauge } from 'lucide-react';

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
          "h-full flex flex-col bg-slate-900/40 border-white/10 transition-all duration-300 relative",
          isFeatured ? "border-primary/50 scale-105" : "hover:border-white/20"
        )}
      >
        {isFeatured && (
          <div className="absolute -top-3 right-6 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
            Most Popular
          </div>
        )}
        <CardHeader className="pt-8">
          <CardTitle className={cn("text-3xl font-bold mb-2", isFeatured ? "text-primary" : "text-white")}>{pkg.name}</CardTitle>
          <CardDescription>{pkg.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 space-y-4">
          <div className="mb-6">
            <span className="text-5xl font-black text-white">KES {pkg.price}</span>
            <span className="text-slate-500">/campaign</span>
          </div>
          <ul className="space-y-3 text-slate-300">
            {pkg.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className={cn("w-5 h-5 rounded-full flex items-center justify-center", isFeatured ? "bg-primary/20 text-primary" : "bg-white/10 text-white")}>
                  <Check size={12} />
                </div>
                <span>{feature.text}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button size="lg" className={cn("w-full font-bold", !isFeatured && "bg-slate-800 hover:bg-slate-700")}>
            Customize & Get Started <ArrowRight className="ml-2" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};


export default function PackagesView() {
  return (
    <main className="relative pt-32 pb-24 px-6 max-w-7xl mx-auto z-10">
      <div className="text-center mb-16">
         <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
          Guaranteed Growth Packages
        </h1>
        <p className="text-slate-400 max-w-3xl mx-auto text-xl font-light">
          Go beyond influencers. Launch comprehensive, multi-channel campaigns managed by our team of experts for one transparent price.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
        {PACKAGE_ORDER.map((pkgName, index) => {
          const pkg = PACKAGES[pkgName];
          return (
            <PackageCard key={pkg.name} pkg={pkg} isFeatured={pkg.isFeatured} index={index} />
          );
        })}
      </div>
       <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Need something different?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-8">
                Every package is fully customizable. Add or remove services to create the perfect campaign for your budget and goals.
            </p>
            <Button variant="outline" size="lg" className="border-primary/50 text-primary hover:bg-primary/10 hover:text-primary font-bold">
                Build a Custom Package
            </Button>
        </div>
    </main>
  );
}
