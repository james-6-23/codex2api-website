import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  children?: ReactNode;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
  titleClassName,
  subtitleClassName,
  children,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={cn(align === "center" ? "text-center" : "text-left", "mb-12 md:mb-16", className)}
    >
      {badge && (
        <div className={cn("mb-4", align === "center" && "flex justify-center")}>
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {badge}
          </span>
        </div>
      )}
      <h2 className={cn("text-display-md mb-4 text-foreground md:mb-5", titleClassName)}>{title}</h2>
      {subtitle && (
        <p className={cn("mx-auto max-w-3xl text-base text-muted-foreground sm:text-lg md:text-xl", align === "left" && "mx-0", subtitleClassName)}>
          {subtitle}
        </p>
      )}
      {children}
    </motion.div>
  );
}
