"use client";

import * as React from "react";
import {
  ActivityIcon,
  BookOpenTextIcon,
  GalleryVerticalEnd,
  HelpCircleIcon,
  KeyRoundIcon,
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
import useSWR from "swr";
import { axiosFetcher } from "@/lib/apiAxios";
import { GetProjectsResponse } from "@/types";
import { Skeleton } from "../ui/skeleton";
import { useParams, usePathname } from "next/navigation";

// This is sample data.
const data = {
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
  ],
  projectNavItems: [
    {
      name: "Overview",
      icon: ActivityIcon,
      to: "",
    },
    {
      name: "Tokens",
      icon: KeyRoundIcon,
      to: "/tokens",
    },
    {
      name: "Project's settings",
      icon: Settings2Icon,
      to: "/settings",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const id = useParams().id as string | undefined;
  const session = useSession();
  const {
    data: projects,
    isLoading,
    error,
  } = useSWR<GetProjectsResponse>(
    "/projects?ownerId=" + session.data?.user.id,
    axiosFetcher
  );
  if (session.status === "unauthenticated" || !session.data)
    return <>You must be logged in to see this page</>;
  if (!isLoading && !projects?.success) return <>Something went wrong</>;
  const user = session.data.user;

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
        {isLoading && <Skeleton className="w-full h-12" />}
        {!isLoading && projects && projects.success && (
          <ProjectSwitcher selectedProjectId={id} projects={projects.data} />
        )}
        <Separator
          orientation="horizontal"
          className=" data-[orientation=horizontal]:h-0.25"
        />
        {id && (
          <GlobalSidebarNav
            items={data.projectNavItems.map((item) => ({
              ...item,
              to: "/projects/" + id + item.to,
            }))}
          />
        )}
      </SidebarContent>
      <SidebarFooter>
        <GlobalSidebarNav items={data.globalNavItems} />
        <NavUser
          user={{
            email: user.email || "*@**.**",
            username: user.username,
            avatar: "/next.svg",
          }}
        />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
