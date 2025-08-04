import OverviewCards from "@/components/(private)/projects/[id]/OverviewCards";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="px-8 py-6 grid gap-4">
      <OverviewCards />
    </main>
  );
}
