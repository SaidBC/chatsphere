import OverviewCards from "@/components/(private)/projects/[id]/OverviewCards";
import apiAxios from "@/lib/apiAxios";
import { authOptions } from "@/lib/auth";
import { GetProjectResponse } from "@/types";
import { getServerSession } from "next-auth";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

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
  if (response.status === 404) return notFound();
  return (
    <main className="px-8 py-6 grid gap-4">
      <OverviewCards />
    </main>
  );
}
