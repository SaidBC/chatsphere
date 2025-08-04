import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ProjectCard from "@/components/(private)/projects/ProjectCard";
import { Button } from "@/components/ui/button";
import apiAxios from "@/lib/apiAxios";
import { GetProjectsResponse } from "@/types";
import { PlusIcon } from "lucide-react";
import { getServerSession } from "next-auth";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function Page() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return <>Invalid session</>;
  const cookieStore = await cookies();
  const response = await apiAxios.get<GetProjectsResponse>(
    "/projects?ownerId=" + session.user.id,
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
    }
  );
  if (!response.data.success)
    return <>{response.data.errors.root || "An Exepected error occured"}</>;
  const projects = response.data.data;
  return (
    <main className="px-8 py-6 grid gap-4">
      <div>
        <h1 className="font-bold text-2xl">Projects</h1>
      </div>
      <div className="grid grid-cols-3 auto-rows-[12rem] gap-4">
        <Button className="h-full" variant="outline" asChild>
          <Link href="/projects/new">
            <PlusIcon />
            <span>Create a project</span>
          </Link>
        </Button>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            description={project.description}
            name={project.name}
            createdAt={project.createdAt}
          />
        ))}
      </div>
    </main>
  );
}
