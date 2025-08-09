import SettingsCard from "@/components/(private)/projects/[id]/settings/SettingsCard";
import apiAxios from "@/lib/apiAxios";
import { authOptions } from "@/lib/auth";
import { GetProjectResponse } from "@/types";
import { getServerSession } from "next-auth";
import { cookies } from "next/headers";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return <>Invalid session</>;
  const cookieStore = await cookies();
  const response = await apiAxios.get<GetProjectResponse>("/projects/" + id, {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  if (!response.data.success) return <>Project not loaded, unexpected error</>;
  const project = response.data.data;
  return (
    <main className="px-8 py-6 grid gap-4">
      <div>
        <span className="font-bold text-2xl gradient-text">
          {project.name}'s Settings
        </span>
        <p className="text-sm ">
          All your project settings is displayed here .
        </p>
      </div>
      <SettingsCard project={project} />
    </main>
  );
}
