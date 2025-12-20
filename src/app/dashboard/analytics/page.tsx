'use client';

import React from 'react';
import {
  DollarSign,
  Users,
  TrendingUp,
  Target,
  BarChart,
  Calendar,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, YAxis, BarChart as RechartsBarChart, Line, LineChart, ResponsiveContainer } from 'recharts';

const chartData = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'hsl(var(--primary))',
  },
  mobile: {
    label: 'Mobile',
    color: 'hsl(var(--accent))',
  },
};

const AnalyticsCard = ({
  title,
  value,
  icon,
  trend,
  period,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  trend: string;
  period: string;
}) => (
  <Card className="bg-slate-900/40 border-white/5">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-slate-400">
        {title}
      </CardTitle>
      {React.createElement(icon, { className: 'h-4 w-4 text-slate-500' })}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold text-white">{value}</div>
      <p className="text-xs text-slate-500">
        <span className="text-emerald-400">{trend}</span> {period}
      </p>
    </CardContent>
  </Card>
);

export default function DashboardAnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Analytics</h2>
          <p className="text-sm text-slate-400">
            Deep dive into your campaign performance and ROI.
          </p>
        </div>
        <Button
          variant="outline"
          className="bg-slate-800 border-white/10 text-slate-300"
        >
          <Calendar size={14} className="mr-2" />
          Last 30 Days
          <ChevronDown size={14} className="ml-2" />
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <AnalyticsCard
          title="Total Spend"
          value="KES 450,200"
          icon={DollarSign}
          trend="+12.5%"
          period="from last month"
        />
        <AnalyticsCard
          title="Total Reach"
          value="1.25M"
          icon={Users}
          trend="+8.2%"
          period="from last month"
        />
        <AnalyticsCard
          title="Avg. Engagement"
          value="4.8%"
          icon={TrendingUp}
          trend="-1.2%"
          period="from last month"
        />
        <AnalyticsCard
          title="Conversion Rate"
          value="2.1%"
          icon={Target}
          trend="+0.5%"
          period="from last month"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-slate-900/40 border-white/5">
          <CardHeader>
            <CardTitle className="text-white">Reach Over Time</CardTitle>
            <CardDescription>
              Total audience reach per month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <RechartsBarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-white/10" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={value => value.slice(0, 3)}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey="desktop"
                  fill="var(--color-desktop)"
                  radius={4}
                />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
              </RechartsBarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-900/40 border-white/5">
            <CardHeader>
                <CardTitle className="text-white">Engagement Rate vs Spend</CardTitle>
                <CardDescription>Monthly trend comparison.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-white/10"/>
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tickFormatter={(value) => value.slice(0,3)} />
                        <YAxis yAxisId="left" tickLine={false} axisLine={false} />
                        <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Line yAxisId="left" type="monotone" dataKey="desktop" name="Engagement" stroke="hsl(var(--primary))" strokeWidth={2} />
                        <Line yAxisId="right" type="monotone" dataKey="mobile" name="Spend" stroke="hsl(var(--accent))" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
