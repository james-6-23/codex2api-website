import codexColorUrl from "@lobehub/icons-static-svg/icons/codex-color.svg?url";
import claudeColorUrl from "@lobehub/icons-static-svg/icons/claude-color.svg?url";
import antigravityColorUrl from "@lobehub/icons-static-svg/icons/antigravity-color.svg?url";
import kiroColorUrl from "@lobehub/icons-static-svg/icons/kiro-color.svg?url";
import grokRawSvg from "@lobehub/icons-static-svg/icons/grok.svg?raw";
import opencodeRawSvg from "@lobehub/icons-static-svg/icons/opencode.svg?raw";
import { cn } from "@/lib/utils";

export type ChannelId = "codex" | "claude" | "grok" | "antigravity" | "kiro" | "opencode";

const COLOR_ICON_URLS: Partial<Record<ChannelId, { src: string; alt: string; rounded?: boolean }>> = {
  codex: { src: codexColorUrl, alt: "Codex (OpenAI)", rounded: true },
  claude: { src: claudeColorUrl, alt: "Claude (Anthropic)" },
  antigravity: { src: antigravityColorUrl, alt: "Antigravity (Google)" },
  kiro: { src: kiroColorUrl, alt: "Kiro" },
};

const MONO_RAW_SVGS: Partial<Record<ChannelId, string>> = {
  grok: grokRawSvg,
  opencode: opencodeRawSvg,
};

interface ChannelLogoProps {
  channel: string;
  size?: number;
  className?: string;
}

export function ChannelLogo({ channel, size = 24, className }: ChannelLogoProps) {
  const id = channel as ChannelId;
  const colorMeta = COLOR_ICON_URLS[id];

  if (colorMeta) {
    return (
      <img
        src={colorMeta.src}
        alt={colorMeta.alt}
        width={size}
        height={size}
        draggable={false}
        className={cn(
          "inline-block shrink-0 select-none object-contain",
          colorMeta.rounded && "rounded-[22%]",
          className,
        )}
        style={{ width: size, height: size }}
      />
    );
  }

  const rawSvg = MONO_RAW_SVGS[id];
  if (!rawSvg) return null;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center leading-none text-foreground [&>svg]:block [&>svg]:h-[1em] [&>svg]:w-[1em]",
        className,
      )}
      style={{ fontSize: size }}
      dangerouslySetInnerHTML={{ __html: rawSvg }}
    />
  );
}
