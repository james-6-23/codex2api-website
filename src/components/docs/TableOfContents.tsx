import { useEffect, useMemo, useState } from "react";
import { extractHeadings } from "@/lib/headings";
import { cn, scrollToAnchor } from "@/lib/utils";

interface TableOfContentsProps {
  content: string;
  title?: string;
}

export function TableOfContents({ content, title }: TableOfContentsProps) {
  const headings = useMemo(
    () => extractHeadings(content).filter((h) => h.level >= 2 && h.level <= 3).slice(0, 40),
    [content],
  );
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-90px 0px -70% 0px", threshold: 0.1 },
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div className="space-y-3">
      {title && <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h4>}
      <ul className="max-h-[70vh] space-y-1.5 overflow-y-auto border-l border-border pl-3 text-xs">
        {headings.map((h) => (
          <li key={h.id} className={cn(h.level === 3 && "pl-3")}>
            <button
              type="button"
              onClick={() => scrollToAnchor(h.id, 96)}
              className={cn(
                "block w-full truncate py-0.5 text-left transition-colors",
                activeId === h.id ? "font-semibold text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {h.text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
