import React, {useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

import { ChevronDownIcon } from "lucide-react"

import { ModeToggle } from "@/components/mode-toggle"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"


import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { ChartPieDonutActive } from "@/components/chart-pie-donut-active"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"


import { Badge } from "@/components/ui/badge"
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"


export default function Assignments() {
  const navigate = useNavigate();

  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  useEffect(()=>{
    const verifyToken =async ()=>{
      const token=localStorage.getItem('token');
      try{
        const response = await fetch(`http://localhost:8000/verify-token/${token}`);
        if (!response.ok){
          throw new Error('Token Verification Failed');
        }

      } catch (error) {
        localStorage.removeItem('token');
        console.log(error)
        navigate('/');
        }
      };
    verifyToken();
  }, [navigate]);

  return (
    <>
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 items-center justify-between pr-6 gap-2 border-b">
          <div className="flex items-center gap-2 px-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Assignments Dashboard
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <ModeToggle />
        </header>
        <h1 className="m-5 cg scroll-m-20 text-5xl tracking-tight font-light text-balance">Current Assignments</h1>
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 lg:grid-cols-2 gap-6 px-3 py-3 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-l lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">

          <Card className="@container/card">
            <CardHeader>
              <CardDescription>English</CardDescription>
              <CardTitle className="text-1xl font-semibold tabular-nums @[250px]/card:text-3xl">
                Assignment 4
              </CardTitle>
              <CardAction>
                <Badge variant="destructive">
                  2 days left
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Non-verbal Communication
              </div>
            </CardFooter>
          </Card>

          <Card className="@container/card">
            <CardHeader>
              <CardDescription>Physics</CardDescription>
              <CardTitle className="text-1xl font-semibold tabular-nums @[250px]/card:text-3xl">
                Assignment 2
              </CardTitle>
              <CardAction>
                <Badge variant="secondary">
                  7 days left
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Moving Charges and Magnetism
              </div>
            </CardFooter>
          </Card>

          <Card className="@container/card">
            <CardHeader>
              <CardDescription>Maths</CardDescription>
              <CardTitle className="text-1xl font-semibold tabular-nums @[250px]/card:text-3xl">
                Assignment 3
              </CardTitle>
              <CardAction>
                <Badge variant="outline">
                  13 days left
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Continuity and differentiability
              </div>
            </CardFooter>
          </Card>
      </div>
      <Separator className="my-4" />
      <h1 className="m-5 mt-7 scroll-m-20 text-5xl cg tracking-tight font-light text-balance">Dispatch new Assignment</h1>
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card gap-6 px-3 py-3 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xl lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
          <Card className="@container/card p-5 mx-6">
          <Label htmlFor="email">Subject</Label>
          <Input id="email" placeholder="Assignment Title"/>
          <Label htmlFor="email">Description</Label>
          <Textarea placeholder="Enter a Description for the Assignment." />
      <div className="flex flex-col gap-3">
      <Label htmlFor="date" className="px-1">
        Submission Date
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="w-48 justify-between font-normal"
          >
            {date ? date.toLocaleDateString() : "Select date"}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(date) => {
              setDate(date)
              setOpen(false)
            }}
          />
        </PopoverContent>
        <div className="flex justify-end">
          <Button className="w-70 h-10 my-5">Dispatch Assignment</Button>
        </div>
      </Popover>
      </div>

        </Card>
      </div>


        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
          </div>
          <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min" />
        </div>
      </SidebarInset>
    </SidebarProvider>


    </>
  )
}