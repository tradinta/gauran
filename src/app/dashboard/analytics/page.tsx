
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
  { month: 'January', desktop: 186, mobile: 80, spend: 250 },
  { month: 'February', desktop: 305, mobile: 200, spend: 350 },
  { month: 'March', desktop: 237, mobile: 120, spend: 300 },
  { month: 'April', desktop: 73, mobile: 190, spend: 200 },
  { month: 'May', desktop: 209, mobile: 130, spend: 400 },
  { month: 'June', desktop: 214, mobile: 140, spend: 450 },
];

const chartConfig = {
  desktop: {
    label: 'Engagement',
    color: 'hsl(var(--primary))',
  },
  mobile: {
    label: 'Reach',
    color: 'hsl(var(--accent))',
  },
   spend: {
    label: 'Spend',
    color: 'hsl(var(--chart-3))',
  }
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
                  name="Desktop"
                  fill="var(--color-desktop)"
                  radius={4}
                />
                <Bar dataKey="mobile" name="Mobile" fill="var(--color-mobile)" radius={4} />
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
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <LineChart
                  accessibilityLayer
                  data={chartData}
                  margin={{
                    left: 12,
                    right: 12,
                  }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-white/10" />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 3)}
                  />
                  <YAxis
                    yAxisId="left"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => `KES ${value / 1000}k`}
                  />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line
                    dataKey="desktop"
                    type="natural"
                    stroke="var(--color-desktop)"
                    strokeWidth={2}
                    yAxisId="left"
                    dot={false}
                  />
                  <Line
                    dataKey="spend"
                    type="natural"
                    stroke="var(--color-spend)"
                    strokeWidth={2}
                    yAxisId="right"
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
