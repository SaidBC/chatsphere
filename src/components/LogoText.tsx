import { cn } from "@/lib/utils";

export default function LogoText({ className }: { className?: string }) {
  return <span className={cn("gradient-text", className)}>ChatSphere</span>;
}
