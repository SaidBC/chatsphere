import LogoText from "@/components/LogoText";

export default function Footer() {
  return (
    <footer className="border border-t-1 border-t-secondary w-full py-6">
      <p className="text-center text-gray-300">
        <LogoText className="font-bold" /> © 2025 All rights reserved.
      </p>
    </footer>
  );
}
