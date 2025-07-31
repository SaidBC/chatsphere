import CreateProjectCard from "@/components/(private)/projects/new/CreateProjectCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <main className="px-8 py-6 grid gap-4">
      <div>
        <Button variant="link" asChild>
          <Link href="/projects">
            <ArrowLeft />
            <span>Back</span>
          </Link>
        </Button>
      </div>
      <CreateProjectCard />
    </main>
  );
}
