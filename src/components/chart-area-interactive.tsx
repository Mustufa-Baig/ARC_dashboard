"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle, 
} from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export const description = "An interactive area chart"

const chartData = [
  { date: "2024-04-01", attendance :  150 },
  { date: "2024-04-02", attendance : 180 },
  { date: "2024-04-03", attendance :  120 },
  { date: "2024-04-04", attendance :  260 },
  { date: "2024-04-05", attendance :  290 },
  { date: "2024-04-06", attendance :  340 },
  { date: "2024-04-07", attendance :  180 },
  { date: "2024-04-08", attendance :  320 },
  { date: "2024-04-09", attendance : 110 },
  { date: "2024-04-10", attendance :  190 },
  { date: "2024-04-11", attendance :  350 },
  { date: "2024-04-12", attendance :  210 },
  { date: "2024-04-13", attendance :  380 },
  { date: "2024-04-14", attendance :  220 },
  { date: "2024-04-15", attendance :  170 },
  { date: "2024-04-16", attendance :  190 },
  { date: "2024-04-17", attendance :  360 },
  { date: "2024-04-18", attendance :  410 },
  { date: "2024-04-19", attendance :  180 },
  { date: "2024-04-20", attendance : 150 },
  { date: "2024-04-21", attendance :  200 },
  { date: "2024-04-22", attendance :  170 },
  { date: "2024-04-23", attendance :  230 },
  { date: "2024-04-24", attendance :  290 },
  { date: "2024-04-25", attendance :  250 },
  { date: "2024-04-26", attendance : 130 },
  { date: "2024-04-27", attendance :  420 },
  { date: "2024-04-28", attendance :  180 },
  { date: "2024-04-29", attendance :  240 },
  { date: "2024-04-30", attendance :  380 },
  { date: "2024-05-01", attendance :  220 },
  { date: "2024-05-02", attendance :  310 },
  { date: "2024-05-03", attendance :  190 },
  { date: "2024-05-04", attendance :  420 },
  { date: "2024-05-05", attendance :  390 },
  { date: "2024-05-06", attendance :  520 },
  { date: "2024-05-07", attendance :  300 },
  { date: "2024-05-08", attendance :  210 },
  { date: "2024-05-09", attendance :  180 },
  { date: "2024-05-10", attendance :  330 },
  { date: "2024-05-11", attendance :  270 },
  { date: "2024-05-12", attendance :  240 },
  { date: "2024-05-13", attendance :  160 },
  { date: "2024-05-14", attendance :  490 },
  { date: "2024-05-15", attendance :  380 },
  { date: "2024-05-16", attendance :  400 },
  { date: "2024-05-17", attendance :  420 },
  { date: "2024-05-18", attendance :  350 },
  { date: "2024-05-19", attendance :  180 },
  { date: "2024-05-20", attendance :  230 },
  { date: "2024-05-21", attendance : 140 },
  { date: "2024-05-22", attendance : 120 },
  { date: "2024-05-23", attendance :  290 },
  { date: "2024-05-24", attendance :  220 },
  { date: "2024-05-25", attendance :  250 },
  { date: "2024-05-26", attendance :  170 },
  { date: "2024-05-27", attendance :  460 },
  { date: "2024-05-28", attendance :  190 },
  { date: "2024-05-29", attendance : 130 },
  { date: "2024-05-30", attendance :  280 },
  { date: "2024-05-31", attendance :  230 },
  { date: "2024-06-01", attendance :  200 },
  { date: "2024-06-02", attendance :  410 },
  { date: "2024-06-03", attendance :  160 },
  { date: "2024-06-04", attendance :  380 },
  { date: "2024-06-05", attendance : 140 },
  { date: "2024-06-06", attendance :  250 },
  { date: "2024-06-07", attendance :  370 },
  { date: "2024-06-08", attendance :  320 },
  { date: "2024-06-09", attendance :  480 },
  { date: "2024-06-10", attendance :  200 },
  { date: "2024-06-11", attendance : 150 },
  { date: "2024-06-12", attendance :  420 },
  { date: "2024-06-13", attendance : 130 },
  { date: "2024-06-14", attendance :  380 },
  { date: "2024-06-15", attendance :  350 },
  { date: "2024-06-16", attendance :  310 },
  { date: "2024-06-17", attendance :  520 },
  { date: "2024-06-18", attendance :  170 },
  { date: "2024-06-19", attendance :  290 },
  { date: "2024-06-20", attendance :  450 },
  { date: "2024-06-21", attendance :  210 },
  { date: "2024-06-22", attendance :  270 },
  { date: "2024-06-23", attendance :  530 },
  { date: "2024-06-24", attendance :  180 },
  { date: "2024-06-25", attendance :  190 },
  { date: "2024-06-26", attendance :  380 },
  { date: "2024-06-27", attendance :  490 },
  { date: "2024-06-28", attendance :  200 },
  { date: "2024-06-29", attendance :  160 },
  { date: "2024-06-30", attendance :  400 },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  desktop: {
    label: "Desktop",
    color: "var(--primary)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--primary)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState("90d")

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d")
    }
  }, [isMobile])

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle className="cg scroll-m-20 text-2xl font-bold tracking-tightcking-tight text-balance">Attendance</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Combined of the entire Class
          </span>
          <span className="@[540px]/card:hidden">Last 3 months</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={setTimeRange}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Last 3 months
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="attendance"
              type="natural"
              fill="url(#fillMobile)"
              stroke="var(--color-mobile)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
