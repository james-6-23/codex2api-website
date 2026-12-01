import { cn } from "@/lib/utils";
import logoDark from "@/assets/logo.png";
import logoLight from "@/assets/logo-light.png";

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export function BrandLogo({ className, alt = "Codex2API" }: BrandLogoProps) {
  const base = cn("rounded-xl object-cover shadow-sm ring-1 ring-black/5 dark:ring-white/10", className);
  return (
    <>
      <img src={logoLight} alt={alt} className={cn(base, "dark:hidden")} />
      <img src={logoDark} alt={alt} className={cn(base, "hidden dark:block")} />
    </>
  );
}
