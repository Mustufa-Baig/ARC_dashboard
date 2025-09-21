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
        <header  className="flex h-16 items-center justify-between pr-6 gap-2 border-b">
          <div className="flex items-center gap-2 px-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Attendance Dashboard
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <ModeToggle />
        </header>

      
      <div className="mx-6 mt-6 shadow-l"> <ChartAreaInteractive/> </div>

      <Card className="@container/card p-5 m-6 shadow-l">
        <h1 id="TitleAttendance" className="m-5 mt-7 scroll-m-20 text-5xl tracking-tight cg font-light text-balance">Upload Attendance</h1>
        <div className="grid w-full max-w-sm items-center gap-3">
          <h1 className="scroll-m-20 text-2xl tracking-tight text-balance">Attendance Sheet File</h1>
          <Input id="picture" type="file" />
        </div>
        <Button className="w-40 h-10">Upload</Button>

      </Card>
        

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