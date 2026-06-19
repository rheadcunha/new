import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "solid";
  className?: string;
}

export function Tag({ children, variant = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        variant === "default" &&
          "border-line bg-surface/60 text-ink-soft",
        variant === "solid" && "border-transparent bg-teal-soft text-teal-deep",
        className
      )}
    >
      {children}
    </span>
  );
}
