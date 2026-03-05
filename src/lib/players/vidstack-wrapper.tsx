"use client";

import { useEffect, useRef } from "react";
import type { EditorConfig } from "@/store/editor-store";

interface VidstackWrapperProps {
  config: EditorConfig;
}

export default function VidstackWrapper({ config }: VidstackWrapperProps) {
  const styleRef = useRef<HTMLStyleElement | null>(null);

  const buildCSS = (config: EditorConfig) => {
    const { theme, layout, typography, glass, icons } = config;
    const glassStyles = glass.enabled
      ? `backdrop-filter: blur(${glass.blurAmount}px); -webkit-backdrop-filter: blur(${glass.blurAmount}px); background: rgba(0,0,0,${(glass.bgOpacity / 100).toFixed(2)}) !important; border-radius: ${glass.borderRadius}px;`
      : `background: ${theme.controlsBg};`;

    return `
media-player {
  --media-brand: ${theme.primaryAccent};
  --media-focus-ring-color: ${theme.primaryAccent};
  --media-slider-track-fill-bg: ${theme.progressBar};
  --media-slider-preview-track-fill-bg: ${theme.progressBar};
  --media-slider-track-progress-bg: ${theme.bufferedBar};
  --media-controls-color: ${theme.textColor};
  --media-font-family: ${typography.fontFamily};
  --media-captions-font-size: ${typography.fontSize}px;
  width: ${layout.width};${layout.height !== "auto" ? `\n  height: ${layout.height};` : ""}
}
media-controls { ${glassStyles} }
.vds-slider [data-part="track-fill"] { background: ${theme.progressBar}; }
.vds-slider [data-part="track-progress"] { background: ${theme.bufferedBar}; }
.vds-button { color: ${theme.textColor}; width: ${icons.size}px; height: ${icons.size}px; }
.vds-button:hover { color: ${theme.activeColor}; }
.vds-time { color: ${theme.textColor}; font-family: ${typography.fontFamily}; font-size: ${typography.fontSize}px; font-weight: ${typography.fontWeight}; letter-spacing: ${typography.letterSpacing}px; ${!typography.showTimeDisplay ? "display:none;" : ""} }
.vds-captions { font-family: ${typography.fontFamily}; }
`;
  };

  useEffect(() => {
    if (!styleRef.current) {
      const s = document.createElement("style");
      document.head.appendChild(s);
      styleRef.current = s;
    }
    styleRef.current.textContent = buildCSS(config);
  }, [config]);

  useEffect(() => {
    return () => {
      if (styleRef.current) {
        styleRef.current.remove();
        styleRef.current = null;
      }
    };
  }, []);

  // Vidstack needs to be loaded dynamically
  return (
    <VidstackPlayer config={config} />
  );
}

function VidstackPlayer({ config }: VidstackWrapperProps) {
  const mounted = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", aspectRatio: "16/9", background: "#000", position: "relative" }}
    >
      <VidstackInner config={config} />
    </div>
  );
}

function VidstackInner({ config }: VidstackWrapperProps) {
  return (
    <VidstackDynamic config={config} />
  );
}

// Dynamic import wrapper using React lazy pattern
import dynamic from "next/dynamic";

const VidstackDynamic = dynamic(
  () => import("./vidstack-inner"),
  {
    ssr: false,
    loading: () => (
      <div style={{ width: "100%", aspectRatio: "16/9", background: "#111", display: "flex", alignItems: "center", justifyContent: "center", color: "#666", fontSize: 13 }}>
        Loading Vidstack...
      </div>
    ),
  }
);
