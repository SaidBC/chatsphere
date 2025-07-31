"use client";

import * as React from "react";
import {
  BookOpenTextIcon,
  GalleryVerticalEnd,
  HelpCircleIcon,
  Settings2Icon,
} from "lucide-react";

import { NavUser } from "@/components/(private)/nav-user";
import WorkspaceSwitcher from "@/components/(private)/WorkspaceSwitcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import DynamicSidebarLogo from "./DynamicSidebarLogo";
import ProjectSwitcher from "./ProjectSwitcher";
import GlobalSidebarNav from "./GlobalSidebarNav";
import { useSession } from "next-auth/react";

// This is sample data.
const data = {
  user: {
    username: "shadcn",
    email: "m@example.com",
    avatar: "/next.svg",
  },
  workspaces: [
    {
      name: "My workspace",
      logo: GalleryVerticalEnd,
      plan: "Free",
    },
  ],
  projects: [
    {
      id: "123491-02",
      name: "First project",
    },
  ],
  globalNavItems: [
    {
      name: "Documentation",
      icon: BookOpenTextIcon,
      to: "/docs",
    },
    {
      name: "Help",
      icon: HelpCircleIcon,
      to: "/help",
    },
    {
      name: "Settings",
      icon: Settings2Icon,
      to: "/settings",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const session = useSession();
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <DynamicSidebarLogo />
        <Separator
          orientation="horizontal"
          className="data-[orientation=horizontal]:h-0.25"
        />
        <WorkspaceSwitcher workspaces={data.workspaces} />
        <Separator
          orientation="horizontal"
          className="data-[orientation=horizontal]:h-0.25"
        />
      </SidebarHeader>
      <SidebarContent className="px-2">
        <ProjectSwitcher projects={data.projects} />
        <Separator
          orientation="horizontal"
          className=" data-[orientation=horizontal]:h-0.25"
        />
      </SidebarContent>
      <SidebarFooter>
        <GlobalSidebarNav items={data.globalNavItems} />
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
