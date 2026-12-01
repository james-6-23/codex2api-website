import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MacOsWindowBarProps {
  size?: "sm" | "md";
  className?: string;
  children?: ReactNode;
}

const dotSize = {
  sm: "h-2.5 w-2.5",
  md: "h-3 w-3",
} as const;

export function MacOsWindowBar({ size = "md", className, children }: MacOsWindowBarProps) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-2", className)}>
      <div className="flex gap-1.5 sm:gap-2">
        <div className={cn("rounded-full bg-[#ff5f56]", dotSize[size])} />
        <div className={cn("rounded-full bg-[#ffbd2e]", dotSize[size])} />
        <div className={cn("rounded-full bg-[#27c93f]", dotSize[size])} />
      </div>
      {children}
    </div>
  );
}
