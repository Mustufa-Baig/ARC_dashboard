import React, {useEffect} from 'react';
import {useNavigate} from 'react-router-dom';


import { ModeToggle } from "@/components/mode-toggle"

import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { ChartPieDonutActive } from "@/components/chart-pie-donut-active"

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

const students = [
  {
    id:'0',
    Name: "Alice",
    Rollno: "91",
    Status: "At-Risk",
    Trend: "Negative",
    Attendance: "40%",
  },
  {
    id:'1',
    Name: "Bob",
    Rollno: "82",
    Status: "Neutral",
    Trend: "Neutral",
    Attendance: "40%",
  },
  {
    id:'2',
    Name: "Charlie",
    Rollno: "105",
    Status: "Imporving",
    Trend: "Positive",
    Attendance: "40%",
  },
  {
  id: '3',
  Name: "Diana",
  Rollno: "76",
  Status: "Neutral",
  Trend: "Negative",
  Attendance: "35%",
},
{
  id: '4',
  Name: "Ethan",
  Rollno: "88",
  Status: "Improving",
  Trend: "Positive",
  Attendance: "55%",
},
{
  id: '5',
  Name: "Fiona",
  Rollno: "67",
  Status: "Neutral",
  Trend: "Neutral",
  Attendance: "60%",
},
{
  id: '6',
  Name: "George",
  Rollno: "93",
  Status: "At-Risk",
  Trend: "Negative",
  Attendance: "30%",
},
{
  id: '7',
  Name: "Hannah",
  Rollno: "99",
  Status: "Improving",
  Trend: "Positive",
  Attendance: "70%",
},
{
  id: '8',
  Name: "Ian",
  Rollno: "58",
  Status: "Neutral",
  Trend: "Neutral",
  Attendance: "50%",
},
{
  id: '9',
  Name: "Julia",
  Rollno: "101",
  Status: "At-Risk",
  Trend: "Negative",
  Attendance: "45%",
},
{
  id: '10',
  Name: "Kevin",
  Rollno: "73",
  Status: "Improving",
  Trend: "Positive",
  Attendance: "65%",
},
{
  id: '11',
  Name: "Laura",
  Rollno: "89",
  Status: "Neutral",
  Trend: "Neutral",
  Attendance: "48%",
},
{
  id: '12',
  Name: "Michael",
  Rollno: "92",
  Status: "Improving",
  Trend: "Negative",
  Attendance: "38%",
},

]

export default function AccordionDemo() {
  const navigate = useNavigate();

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
                    ARC Dashboard
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <ModeToggle />
      </header>
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 lg:grid-cols-2 gap-6 px-3 py-3 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-l lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">

          <Card>
            <CardHeader>
              <CardTitle className="cg scroll-m-20 text-3xl py-2 font-bold tracking-tightcking-tight text-balance">Class</CardTitle>
              <CardDescription className="cg scroll-m-20 text-5xl tracking-tight text-balance">Data Science</CardDescription>
              <CardDescription className="scroll-m-20 text-2xl font-light tracking-tight text-balance">[ Section A ] [ 5th Sem ]</CardDescription>
            
              <div className="text-muted-foreground">
                LNCT Excellence
              </div>
            
            </CardHeader>
          </Card>

          <Card className="@container/card">
        <CardHeader>
          <CardDescription>Progress synapse</CardDescription>
          <CardTitle className="text-1xl font-semibold tabular-nums @[250px]/card:text-3xl">
            12 Impoving
          </CardTitle>
          <CardTitle className="text-1xl font-semibold tabular-nums @[250px]/card:text-3xl">
            9 At-Risk
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Trending upwards this month <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            40% Higher than last month
          </div>
        </CardFooter>
      </Card>
        </div>
            <div className="px-4">
              <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 lg:grid-cols-2 gap-6 px-3 py-3 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-l lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">

                <ChartAreaInteractive />
                <ChartPieDonutActive />
              </div>

            <Table>
          <TableCaption>Students Progress</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Students</TableHead>
              <TableHead>Roll no</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Trend</TableHead>
              <TableHead className="text-right pr-15">Attendance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.Name}</TableCell>
                <TableCell>{student.Rollno}</TableCell>
                <TableCell>
                {student.Status=="At-Risk" ? 
                <Badge
                  className="h-5 min-w-5 px-2"
                  variant="destructive"
                >
                  At-Risk
                </Badge> : 
                <Badge
                  className="bg-gray-200 dark:bg-gray-600"
                  variant="outline"
                >
                  {student.Status}
                </Badge>}
              </TableCell>
                <TableCell>{student.Trend}</TableCell>
                <TableCell className="text-right pr-20">{student.Attendance}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>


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