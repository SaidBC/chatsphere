import { cn } from "@/lib/utils";

interface SuccessTextProps {
  id?: string;
  message: string;
  className?: string;
}

export default function SuccessText({
  id,
  message,
  className = "",
}: SuccessTextProps) {
  return (
    <p
      id={id}
      role="alert"
      aria-live="assertive"
      className={cn("text-sm text-green-500", className)}
    >
      {message}
    </p>
  );
}
