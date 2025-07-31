import LogoText from "@/components/LogoText";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 h-16 fixed z-50 bg-background w-full">
      <LogoText className="text-2xl font-bold" />
      <NavLinks />
    </header>
  );
}
