
"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { time: "00:00", ingress: 45, egress: 32 },
  { time: "04:00", ingress: 52, egress: 38 },
  { time: "08:00", ingress: 140, egress: 85 },
  { time: "12:00", ingress: 210, egress: 120 },
  { time: "16:00", ingress: 180, egress: 95 },
  { time: "20:00", ingress: 90, egress: 50 },
  { time: "23:59", ingress: 60, egress: 42 },
]

const chartConfig = {
  ingress: {
    label: "Ingress Traffic",
    color: "hsl(var(--chart-1))",
  },
  egress: {
    label: "Egress Traffic",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function NetworkChart() {
  return (
    <div className="h-[300px] w-full">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value}
            />
            <YAxis hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillIngress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-ingress)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-ingress)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="fillEgress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-egress)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-egress)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              dataKey="egress"
              type="natural"
              fill="url(#fillEgress)"
              fillOpacity={0.4}
              stroke="var(--color-egress)"
              stackId="a"
            />
            <Area
              dataKey="ingress"
              type="natural"
              fill="url(#fillIngress)"
              fillOpacity={0.4}
              stroke="var(--color-ingress)"
              stackId="a"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
