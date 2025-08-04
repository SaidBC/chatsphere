"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useParams } from "next/navigation";
import ProjectBreadcrumbItem from "./ProjectBreadcrumbItem";
import Link from "next/link";

export default function Header() {
  const { ["id"]: id } = useParams();
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:block">
              {id && (
                <BreadcrumbLink asChild>
                  <Link href="/projects">My Workspace</Link>
                </BreadcrumbLink>
              )}
              {!id && <BreadcrumbPage>My Workspace</BreadcrumbPage>}
            </BreadcrumbItem>
            {id && (
              <>
                <BreadcrumbSeparator className="hidden md:block" />
                <ProjectBreadcrumbItem
                  id={typeof id === "string" ? id : id[1]}
                />
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
}
