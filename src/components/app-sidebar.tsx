import * as React from "react"
import { GalleryVerticalEnd } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  navMain: [
    {
      title: "Class Dashboard",
      url: "home"
    },
    {
      title: "Assignments",
      url: "assignments"
    },
    {
      title: "Student Info",
      url: "student_info",
      items: [
        {
          title: "Performance Tracker",
          url: "student_info",
        },
        {
          title: "Document Manager",
          url: "#",
        }
      ],
    },
    {
      title: "Attendance",
      url: "attendance",
      items: [
        {
          title: "Regular Update",
          url: "attendance",
        },
        {
          title: "Upload Attendance file",
          url: "attendance#TitleAttendance",
        }
      ],
    },
    {
      title: "Upload Results",
      url: "results"
    },
    {
      title: "Study Resources",
      url: "#",
      items: [
        {
          title: "Class Recordings",
          url: "#",
        },
        {
          title: "PPT and PDFs",
          url: "#",
        },
        {
          title: "Extra Learning Resources",
          url: "#",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="home">
                <div className="p-1 bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <img src="/arc.png"/>
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">ARC</span>
                  <span className="">v0.2 Alpha</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <a href={item.url} className="font-medium">
                    {item.title}
                  </a>
                </SidebarMenuButton>
                {item.items?.length ? (
                  <SidebarMenuSub>
                    {item.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton asChild isActive={item.isActive}>
                          <a href={item.url}>{item.title}</a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
