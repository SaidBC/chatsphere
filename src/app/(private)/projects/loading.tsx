import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusIcon } from "lucide-react";
import Link from "next/link";

export default function Loading() {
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
      </div>
    </main>
  );
}
