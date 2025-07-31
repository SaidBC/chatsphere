"use client";

import LogoText from "@/components/LogoText";
import { useSidebar } from "@/components/ui/sidebar";

export default function DynamicSidebarLogo() {
  const { open } = useSidebar();
  return (
    <div className="text-center font-bold text-2xl py-2">
      {open ? <LogoText /> : <span className="gradient-text">CS</span>}
    </div>
  );
}
