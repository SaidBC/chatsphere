"use client";
import { TriangleAlertIcon, XIcon } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface PagePopupProps {
  children: React.ReactNode;
  variant: "warning" | "danger" | "success";
  open?: boolean;
}
export default function PagePopup({ children, open = true }: PagePopupProps) {
  const [openPopup, setOpenPopup] = useState(open);
  const handleClosePopup = () => setOpenPopup(false);
  if (openPopup === false) return null;
  return (
    <div className="sticky top-0 z-50 flex justify-between bg-amber-400 text-amber-800 py-2 px-4 items-center">
      <div className="flex items-center gap-2">
        <TriangleAlertIcon />
        {children}
      </div>
      <div>
        <Button onClick={handleClosePopup} variant="outline">
          <XIcon />
        </Button>
      </div>
    </div>
  );
}
