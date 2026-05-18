"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  { date: "Apr 2", desktop: 186, mobile: 172 },
  { date: "Apr 4", desktop: 210, mobile: 198 },
  { date: "Apr 6", desktop: 248, mobile: 231 },
  { date: "Apr 8", desktop: 192, mobile: 205 },
  { date: "Apr 10", desktop: 275, mobile: 260 },
  { date: "Apr 12", desktop: 301, mobile: 288 },
  { date: "Apr 14", desktop: 264, mobile: 251 },
  { date: "Apr 16", desktop: 289, mobile: 276 },
  { date: "Apr 18", desktop: 318, mobile: 302 },
  { date: "Apr 20", desktop: 342, mobile: 329 },
  { date: "Apr 22", desktop: 298, mobile: 284 },
  { date: "Apr 24", desktop: 325, mobile: 310 },
  { date: "Apr 26", desktop: 356, mobile: 338 },
  { date: "Apr 28", desktop: 372, mobile: 351 },
  { date: "Apr 30", desktop: 388, mobile: 364 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

type MetricKey = "desktop" | "mobile";

const totals = { desktop: 7324, mobile: 7250 };

export function RobotsDemandChart() {
  const [activeMetric, setActiveMetric] = React.useState<MetricKey>("desktop");

  return (
    <Card className="border-zinc-800 bg-zinc-950 text-zinc-50 shadow-xl">
      <CardHeader className="flex flex-col gap-4 border-b border-zinc-800 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <CardTitle className="text-base font-semibold text-white sm:text-lg">
            Bar Chart — Interactive
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Showing total visitors for the last 3 months
          </CardDescription>
        </div>
        <div className="flex gap-6 text-sm">
          {(["desktop", "mobile"] as const).map((metric) => (
            <button
              key={metric}
              type="button"
              onClick={() => setActiveMetric(metric)}
              className={`text-left transition-opacity ${
                activeMetric === metric ? "opacity-100" : "opacity-50"
              }`}
            >
              <p className="text-zinc-400 capitalize">{chartConfig[metric].label}</p>
              <p className="text-2xl font-bold tabular-nums text-white">
                {totals[metric].toLocaleString()}
              </p>
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[280px] w-full min-h-[240px] sm:h-[300px]"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="#27272a" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              minTickGap={24}
              tick={{ fill: "#a1a1aa", fontSize: 11 }}
            />
            <ChartTooltip
              cursor={{ fill: "rgba(255,255,255,0.06)" }}
              content={
                <ChartTooltipContent
                  className="border-zinc-700 bg-zinc-900 text-zinc-50"
                />
              }
            />
            <Bar
              dataKey={activeMetric}
              fill={`var(--color-${activeMetric})`}
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
