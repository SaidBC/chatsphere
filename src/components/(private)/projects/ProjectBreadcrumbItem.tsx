"use client";
import { BreadcrumbItem, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { axiosFetcher } from "@/lib/apiAxios";
import { GetProjectResponse } from "@/types";
import useSWR from "swr";

export default function ProjectBreadcrumbItem({ id }: { id: string }) {
  const {
    data: project,
    isLoading,
    error,
  } = useSWR<GetProjectResponse>("/projects/" + id, axiosFetcher);
  if (!isLoading && !project?.success) return <>{project?.errors.root}</>;

  return (
    <BreadcrumbItem>
      <BreadcrumbPage>
        {isLoading && <Skeleton className="w-30 h-4" />}
        {!isLoading && project && project.success && <>{project.data.name}</>}
      </BreadcrumbPage>
    </BreadcrumbItem>
  );
}
