import Header from "@/components/(private)/projects/Header";

import { SidebarInset } from "@/components/ui/sidebar";

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SidebarInset>
        <Header />
        {children}
      </SidebarInset>
    </>
  );
}
