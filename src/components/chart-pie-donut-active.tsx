"use client"

import { TrendingUp } from "lucide-react"
import { Label, Pie, PieChart, Sector } from "recharts"
import { type PieSectorDataItem } from "recharts/types/polar/Pie"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "A donut chart with an active sector"

const chartData = [
  { browser: "chrome", visitors: 9, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 12, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 10, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 42, fill: "var(--color-edge)" },
]

const chartConfig = {
  chrome: {
    label: "At-Risk",
    color: "var(--chart-1)",
  },
  safari: {
    label: "Improving",
    color: "var(--chart-2)",
  },
  firefox: {
    label: "Declining",
    color: "var(--chart-3)",
  },
  edge: {
    label: "Neutral",
    color: "var(--chart-4)",
  }
} satisfies ChartConfig

export function ChartPieDonutActive() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle className="cg scroll-m-20 text-2xl font-bold tracking-tight text-balance">At-Risk students</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={60}
              strokeWidth={5}
              activeIndex={0}
              activeShape={({
                outerRadius = 0,
                ...props
              }: PieSectorDataItem) => (
                <Sector {...props} outerRadius={outerRadius + 15} />
              )}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Impoving by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing collective progress of class
        </div>
      </CardFooter>
    </Card>
  )
}
