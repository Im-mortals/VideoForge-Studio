"use client";

import { useEffect, useRef, useCallback } from "react";
import type { EditorConfig } from "@/store/editor-store";

interface ArtPlayerWrapperProps {
  config: EditorConfig;
}

export default function ArtPlayerWrapper({ config }: ArtPlayerWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<unknown>(null);
  const styleRef = useRef<HTMLStyleElement | null>(null);

  const injectCSS = useCallback((config: EditorConfig) => {
    const { theme, layout, typography, glass, icons } = config;
    const glassStyles = glass.enabled
      ? `backdrop-filter: blur(${glass.blurAmount}px); -webkit-backdrop-filter: blur(${glass.blurAmount}px); background: rgba(0,0,0,${(glass.bgOpacity / 100).toFixed(2)}) !important; border-radius: ${glass.borderRadius}px;${glass.shadowIntensity > 0 ? ` box-shadow: 0 ${glass.shadowIntensity}px ${glass.shadowIntensity * 3}px rgba(0,0,0,0.6);` : ""}`
      : `background: ${theme.controlsBg} !important;`;

    return `
.art-video-player { font-family: ${typography.fontFamily} !important; }
.art-bottom { ${glassStyles} height: ${layout.controlBarHeight}px !important; }
.art-control { color: ${theme.textColor} !important; }
.art-control:hover { background: ${theme.hoverColor} !important; }
.art-progress .art-control-progress-inner { background: ${theme.progressBar} !important; }
.art-progress .art-control-progress-loaded { background: ${theme.bufferedBar} !important; }
.art-control-time { color: ${theme.textColor} !important; font-size: ${typography.fontSize}px !important; font-family: ${typography.fontFamily} !important; font-weight: ${typography.fontWeight} !important; letter-spacing: ${typography.letterSpacing}px !important; ${!typography.showTimeDisplay ? "display:none!important;" : ""} }
.art-icon svg { width: ${icons.size}px !important; height: ${icons.size}px !important; }
.art-icon svg path, .art-icon svg line, .art-icon svg circle, .art-icon svg polyline, .art-icon svg rect { stroke-width: ${icons.strokeWidth} !important; ${icons.colorOverride ? `stroke: ${icons.colorOverride} !important;` : ""} }
.art-notice-inner { background: rgba(0,0,0,0.8); color: #fff; border-radius: 4px; padding: 4px 10px; font-size: 13px; }
`;
  }, []);

  const buildPlayer = useCallback(async () => {
    if (!containerRef.current) return;

    // Destroy existing
    if (playerRef.current) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (playerRef.current as any).destroy(true);
      } catch {
        /* ignore */
      }
      playerRef.current = null;
    }

    // Remove old style
    if (styleRef.current) {
      styleRef.current.remove();
      styleRef.current = null;
    }

    // Inject CSS
    const style = document.createElement("style");
    style.textContent = injectCSS(config);
    document.head.appendChild(style);
    styleRef.current = style;

    const [{ default: Artplayer }, { default: Hls }] = await Promise.all([
      import("artplayer"),
      import("hls.js"),
    ]);

    const isHls =
      config.videoUrl.includes(".m3u8") || config.videoFormat === "m3u8";

    const art = new Artplayer({
      container: containerRef.current,
      url: config.videoUrl,
      type: isHls ? "m3u8" : "auto",
      autoplay: config.features.autoplay,
      muted: config.features.mutedStart,
      loop: config.features.loop,
      volume: 1,
      playbackRate: config.overlay.defaultPlaybackSpeed,
      preload: "metadata",
      theme: config.theme.primaryAccent,
      lang: "en",
      pip: config.features.pip,
      hotkey: config.features.keyboardShortcuts,
      screenshot: config.features.screenshot,
      setting: config.overlay.showSettingsMenu,
      contextmenu: config.features.contextMenu,
      miniProgressBar: true,
      controls: [
        ...(config.overlay.showRewindFwdButtons
          ? [
              {
                position: "left" as const,
                html: `<svg width="${config.icons.size}" height="${config.icons.size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5"></line></svg>`,
                tooltip: `−${config.overlay.rewindFwdSeconds}s`,
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                click: (art: any) => { art.currentTime = Math.max(0, art.currentTime - config.overlay.rewindFwdSeconds); },
              },
              {
                position: "left" as const,
                html: `<svg width="${config.icons.size}" height="${config.icons.size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19"></line></svg>`,
                tooltip: `+${config.overlay.rewindFwdSeconds}s`,
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                click: (art: any) => { art.currentTime = Math.min(art.duration, art.currentTime + config.overlay.rewindFwdSeconds); },
              },
            ]
          : []),
        ...(config.overlay.showSpeedMenu
          ? [
              {
                position: "right" as const,
                html: "Speed",
                selector: config.overlay.speedOptions.map(s => ({
                  html: `${s}x`,
                  value: s,
                  default: s === config.overlay.defaultPlaybackSpeed,
                })),
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onSelect: (item: any, art: any) => {
                  art.playbackRate = item.value;
                  return item.html;
                },
              },
            ]
          : []),
      ],
      ...(config.subtitleTracks.length > 0
        ? {
            subtitle: {
              url:
                config.subtitleTracks.find(t => t.default)?.url ||
                config.subtitleTracks[0]?.url ||
                "",
              type: "vtt" as const,
              encoding: "utf-8",
              escape: true,
              style: {
                color: config.theme.textColor,
                fontFamily: config.typography.fontFamily,
              },
            },
          }
        : {}),
      ...(isHls
        ? {
            customType: {
              m3u8: (video: HTMLVideoElement, url: string) => {
                if (Hls.isSupported()) {
                  const hls = new Hls({ autoStartLoad: true });
                  hls.loadSource(url);
                  hls.attachMedia(video);
                } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
                  video.src = url;
                }
              },
            },
          }
        : {}),
    });

    playerRef.current = art;
  }, [config, injectCSS]);

  useEffect(() => {
    buildPlayer();
    return () => {
      if (playerRef.current) {
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (playerRef.current as any).destroy(true);
        } catch {
          /* ignore */
        }
        playerRef.current = null;
      }
      if (styleRef.current) {
        styleRef.current.remove();
        styleRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.videoUrl, config.videoFormat]);

  // Live CSS updates without destroying player
  useEffect(() => {
    if (styleRef.current) {
      styleRef.current.textContent = injectCSS(config);
    }
  }, [config, injectCSS]);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", aspectRatio: "16/9", background: "#000" }}
    />
  );
}
