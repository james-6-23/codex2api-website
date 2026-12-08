import codexColorUrl from "@lobehub/icons-static-svg/icons/codex-color.svg?url";
import claudeColorUrl from "@lobehub/icons-static-svg/icons/claude-color.svg?url";
import antigravityColorUrl from "@lobehub/icons-static-svg/icons/antigravity-color.svg?url";
import kiroColorUrl from "@lobehub/icons-static-svg/icons/kiro-color.svg?url";
import grokRawSvg from "@lobehub/icons-static-svg/icons/grok.svg?raw";
import opencodeRawSvg from "@lobehub/icons-static-svg/icons/opencode.svg?raw";

const COLOR_ICON_URLS: Record<string, { src: string; alt: string; rounded?: boolean }> = {
  codex: { src: codexColorUrl, alt: "Codex (OpenAI)", rounded: true },
  claude: { src: claudeColorUrl, alt: "Claude (Anthropic)" },
  antigravity: { src: antigravityColorUrl, alt: "Antigravity (Google)" },
  kiro: { src: kiroColorUrl, alt: "Kiro" },
};

const MONO_RAW_SVGS: Record<string, string> = {
  grok: grokRawSvg,
  opencode: opencodeRawSvg,
};

export function ChannelIconReact({ channel, size = 14 }: { channel: string; size?: number }) {
  const colorMeta = COLOR_ICON_URLS[channel];
  if (colorMeta) {
    return (
      <img
        src={colorMeta.src}
        alt={colorMeta.alt}
        width={size}
        height={size}
        draggable={false}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          display: "inline-block",
          flexShrink: 0,
          borderRadius: colorMeta.rounded ? "22%" : undefined,
        }}
      />
    );
  }
  const rawSvg = MONO_RAW_SVGS[channel];
  if (!rawSvg) return null;
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        flexShrink: 0,
        lineHeight: 1,
        fontSize: size,
      }}
      dangerouslySetInnerHTML={{ __html: rawSvg }}
    />
  );
}
