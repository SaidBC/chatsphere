import { cn } from "@/lib/utils";
import { ChatSkeleton } from "@/components/ChatSkeleton";

export default function PricingHero({ className }: { className?: string }) {
  return (
    <section
      className={cn("text-center grid gap-4 relative pt-34 pb-30", className)}
    >
      <ChatSkeleton className="absolute -z-1" />
      <div className="absolute -z-1 right-0 top-1/2 grid gap-4">
        <ChatSkeleton />
        <ChatSkeleton />
      </div>
      <ChatSkeleton className="absolute -z-1 bottom-0" />
      <h1 className="font-bold text-2xl gradient-text">Pricing</h1>
      <div className="grid gap-2">
        <p className="font-bold text-3xl">
          Build for free. Pay when you launch.
        </p>
        <p className="font-bold text-xl">
          All features free to use in development mode
        </p>
      </div>
    </section>
  );
}
