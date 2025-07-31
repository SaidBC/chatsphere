import Link from "next/link";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import { LucideIcon } from "lucide-react";

interface GlobalSidebarNavProps {
  items: {
    name: string;
    icon: LucideIcon;
    to: string;
  }[];
}

export default function GlobalSidebarNav({ items }: GlobalSidebarNavProps) {
  return (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.name}>
          <SidebarMenuButton asChild>
            <Link href={item.to}>
              <item.icon />
              <span>{item.name}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
