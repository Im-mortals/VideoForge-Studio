import type { EditorConfig } from "@/store/editor-store";

export function generateCSS(config: EditorConfig): string {
  const { theme, layout, typography, glass, icons } = config;

  const glassStyles = glass.enabled
    ? `  backdrop-filter: blur(${glass.blurAmount}px);
  -webkit-backdrop-filter: blur(${glass.blurAmount}px);
  background: rgba(0,0,0,${(glass.bgOpacity / 100).toFixed(2)}) !important;
  border-radius: ${glass.borderRadius}px;${glass.shadowIntensity > 0 ? `\n  box-shadow: 0 ${glass.shadowIntensity}px ${glass.shadowIntensity * 3}px rgba(0,0,0,0.6);` : ""}`
    : "";

  if (config.player === "artplayer") {
    return `/* VideoForge Studio — ArtPlayer Theme
 * Generated: ${new Date().toISOString()}
 */

:root {
  --vf-accent: ${theme.primaryAccent};
  --vf-controls-bg: ${theme.controlsBg};
  --vf-progress: ${theme.progressBar};
  --vf-buffered: ${theme.bufferedBar};
  --vf-text: ${theme.textColor};
  --vf-hover: ${theme.hoverColor};
  --vf-active: ${theme.activeColor};
  --vf-font: ${typography.fontFamily};
  --vf-font-size: ${typography.fontSize}px;
  --vf-font-weight: ${typography.fontWeight};
  --vf-letter-spacing: ${typography.letterSpacing}px;
  --vf-icon-size: ${icons.size}px;
  --vf-bar-height: ${layout.controlBarHeight}px;
}

/* Player container */
.art-video-player {
  font-family: var(--vf-font) !important;
  width: ${layout.width};${layout.height !== "auto" ? `\n  height: ${layout.height};` : ""}
}

/* Controls bar */
.art-controls {
  height: var(--vf-bar-height) !important;${glassStyles ? `\n${glassStyles}` : `\n  background: var(--vf-controls-bg) !important;`}
}

/* Progress: played */
.art-progress-played,
.art-control-progress-inner {
  background: var(--vf-progress) !important;
  accent-color: var(--vf-progress);
}

/* Progress: buffered */
.art-progress-loaded,
.art-control-progress-loaded {
  background: var(--vf-buffered) !important;
}

/* All control buttons */
.art-control {
  color: var(--vf-text) !important;
}
.art-control:hover {
  background: var(--vf-hover) !important;
  color: var(--vf-active) !important;
}

/* Icons */
.art-icon svg {
  width: var(--vf-icon-size) !important;
  height: var(--vf-icon-size) !important;${icons.colorOverride ? `\n  color: ${icons.colorOverride} !important;` : ""}
}
.art-icon svg path,
.art-icon svg line,
.art-icon svg circle,
.art-icon svg polyline {
  stroke-width: ${icons.strokeWidth} !important;
}

/* Time display */
.art-control-time {
  font-family: var(--vf-font) !important;
  font-size: var(--vf-font-size) !important;
  font-weight: var(--vf-font-weight) !important;
  letter-spacing: var(--vf-letter-spacing) !important;
  color: var(--vf-text) !important;${!typography.showTimeDisplay ? "\n  display: none !important;" : ""}
}

/* Toast/notice */
.art-notice-inner {
  background: rgba(0,0,0,0.8);
  color: #fff;
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 13px;
}

/* Loading indicator */
.art-loading {
  color: var(--vf-accent) !important;
}

/* Subtitle text */
.art-subtitle p {
  font-family: var(--vf-font) !important;
  font-size: calc(var(--vf-font-size) * 1.15) !important;
}
`;
  }

  if (config.player === "vidstack") {
    return `/* VideoForge Studio — Vidstack Theme
 * Generated: ${new Date().toISOString()}
 */

media-player {
  --media-brand: ${theme.primaryAccent};
  --media-focus-ring-color: ${theme.primaryAccent};
  --media-slider-track-fill-bg: ${theme.progressBar};
  --media-slider-preview-track-fill-bg: ${theme.progressBar};
  --media-slider-track-progress-bg: ${theme.bufferedBar};
  --media-controls-bg: ${theme.controlsBg};
  --media-controls-color: ${theme.textColor};
  --media-font-family: ${typography.fontFamily};
  --media-captions-font-size: ${typography.fontSize}px;
  width: ${layout.width};${layout.height !== "auto" ? `\n  height: ${layout.height};` : ""}
}

media-controls {${glassStyles ? `\n${glassStyles}` : `\n  background: var(--media-controls-bg);`}
  height: ${layout.controlBarHeight}px;
}

media-time-slider [part="track-fill"] {
  background: ${theme.progressBar};
}
media-time-slider [part="track-progress"] {
  background: ${theme.bufferedBar};
}

media-play-button,
media-fullscreen-button,
media-pip-button,
media-mute-button {
  color: ${theme.textColor};
  width: ${icons.size}px;
  height: ${icons.size}px;
}
media-play-button:hover,
media-fullscreen-button:hover,
media-pip-button:hover,
media-mute-button:hover {
  color: ${theme.activeColor};
}

media-time {
  color: ${theme.textColor};
  font-family: ${typography.fontFamily};
  font-size: ${typography.fontSize}px;
  font-weight: ${typography.fontWeight};
  letter-spacing: ${typography.letterSpacing}px;${!typography.showTimeDisplay ? "\n  display: none;" : ""}
}
`;
  }

  // Generic fallback
  return `/* VideoForge Studio — Generic CSS Theme
 * Generated: ${new Date().toISOString()}
 * Adapt selectors for your player.
 */

:root {
  --vf-accent: ${theme.primaryAccent};
  --vf-controls-bg: ${theme.controlsBg};
  --vf-progress: ${theme.progressBar};
  --vf-buffered: ${theme.bufferedBar};
  --vf-text: ${theme.textColor};
  --vf-font: ${typography.fontFamily};
  --vf-font-size: ${typography.fontSize}px;
  --vf-bar-height: ${layout.controlBarHeight}px;
  --vf-icon-size: ${icons.size}px;
}
`;
}

export function generateJS(config: EditorConfig): string {
  let advancedConfig: Record<string, unknown> = {};
  try {
    advancedConfig = JSON.parse(config.advancedJson);
  } catch {
    /* ignore */
  }

  if (config.player === "artplayer") {
    const needsHls =
      config.features.liveStreamMode ||
      config.videoFormat === "m3u8" ||
      config.videoUrl.includes(".m3u8");

    return `// VideoForge Studio — ArtPlayer Config
// Generated: ${new Date().toISOString()}

import Artplayer from 'artplayer';${needsHls ? "\nimport Hls from 'hls.js';" : ""}

const player = new Artplayer({
  container: '#art-player',
  url: '${config.videoUrl}',
  autoplay: ${config.features.autoplay},
  muted: ${config.features.mutedStart},
  loop: ${config.features.loop},
  volume: 1,
  playbackRate: ${config.overlay.defaultPlaybackSpeed},
  preload: 'metadata',
  theme: '${config.theme.primaryAccent}',
  lang: 'en',
  pip: ${config.features.pip},
  hotkey: ${config.features.keyboardShortcuts},
  screenshot: ${config.features.screenshot},
  setting: ${config.overlay.showSettingsMenu},
  contextmenu: ${config.features.contextMenu},
  miniProgressBar: true,
  controls: [${
    config.overlay.showRewindFwdButtons
      ? `
    {
      position: 'left',
      html: '⏪',
      tooltip: 'Rewind ${config.overlay.rewindFwdSeconds}s',
      click: (art) => { art.currentTime -= ${config.overlay.rewindFwdSeconds}; },
    },
    {
      position: 'left',
      html: '⏩',
      tooltip: 'Forward ${config.overlay.rewindFwdSeconds}s',
      click: (art) => { art.currentTime += ${config.overlay.rewindFwdSeconds}; },
    },`
      : ""
  }${
    config.overlay.showSpeedMenu
      ? `
    {
      position: 'right',
      html: 'Speed',
      selector: [${config.overlay.speedOptions.map(s => `{ html: '${s}x', value: ${s} }`).join(", ")}],
      onSelect: (item, art) => { art.playbackRate = item.value; return item.html; },
    },`
      : ""
  }
  ],${
    config.subtitleTracks.length > 0
      ? `
  subtitle: {
    url: '${config.subtitleTracks.find(t => t.default)?.url || config.subtitleTracks[0]?.url || ""}',
    type: 'vtt',
    encoding: 'utf-8',
    style: { color: '${config.theme.textColor}', fontFamily: '${config.typography.fontFamily}' },
  },`
      : ""
  }${
    needsHls
      ? `
  customType: {
    m3u8: (video, url) => {
      if (Hls.isSupported()) {
        const hls = new Hls({ autoStartLoad: true });
        hls.loadSource(url);
        hls.attachMedia(video);
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = url;
      }
    },
  },`
      : ""
  }
  // Advanced overrides
  ...${JSON.stringify(advancedConfig, null, 2)},
});

player.on('ready', () => console.log('Player ready'));
export default player;
`;
  }

  if (config.player === "vidstack") {
    return `// VideoForge Studio — Vidstack Player (React)
// Generated: ${new Date().toISOString()}

import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/video.css';
import { MediaPlayer, MediaProvider, DefaultVideoLayout, defaultLayoutIcons } from '@vidstack/react';

export function VideoPlayer() {
  return (
    <MediaPlayer
      src="${config.videoUrl}"
      autoPlay={${config.features.autoplay}}
      muted={${config.features.mutedStart}}
      loop={${config.features.loop}}
      playsInline
    >
      <MediaProvider />
      <DefaultVideoLayout
        icons={defaultLayoutIcons}
        thumbnails="${config.overlay.showSettingsMenu ? "true" : "false"}"
      />
    </MediaPlayer>
  );
}
`;
  }

  return `// VideoForge Studio — Generated Config
// Player: ${config.player}
// Generated: ${new Date().toISOString()}

export const playerConfig = ${JSON.stringify(
    {
      url: config.videoUrl,
      autoplay: config.features.autoplay,
      muted: config.features.mutedStart,
      loop: config.features.loop,
    },
    null,
    2
  )};
`;
}

export function generateHTML(config: EditorConfig): string {
  const css = generateCSS(config);
  const js = generateJS(config);

  if (config.player === "artplayer") {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Video Player</title>
  <script src="https://cdn.jsdelivr.net/npm/artplayer/dist/artplayer.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/hls.js/dist/hls.min.js"><\/script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #000; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
    #art-player { width: 100%; max-width: 960px; aspect-ratio: 16/9; }
${css.split("\n").map(l => "    " + l).join("\n")}
  </style>
</head>
<body>
  <div id="art-player"></div>
  <script>
    const player = new Artplayer({
      container: '#art-player',
      url: '${config.videoUrl}',
      autoplay: ${config.features.autoplay},
      muted: ${config.features.mutedStart},
      loop: ${config.features.loop},
      volume: 1,
      theme: '${config.theme.primaryAccent}',
      pip: ${config.features.pip},
      hotkey: ${config.features.keyboardShortcuts},
      setting: ${config.overlay.showSettingsMenu},
      contextmenu: ${config.features.contextMenu},
      miniProgressBar: true,
    });
  <\/script>
</body>
</html>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Video Player</title>
  <style>
${css.split("\n").map(l => "  " + l).join("\n")}
  </style>
</head>
<body>
  <!-- Player markup goes here -->
  <!--
${js.split("\n").map(l => "  " + l).join("\n")}
  -->
</body>
</html>`;
}

export function generateReactComponent(config: EditorConfig): string {
  const css = generateCSS(config);

  if (config.player === "artplayer") {
    return `// VideoForge Studio — ArtPlayer React Component
// Generated: ${new Date().toISOString()}

'use client'; // Remove if not using Next.js

import { useEffect, useRef } from 'react';
import Artplayer from 'artplayer';
import Hls from 'hls.js';

const PLAYER_CSS = \`
${css}
\`;

export default function ArtPlayerComponent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Artplayer | null>(null);

  useEffect(() => {
    // Inject CSS
    const style = document.createElement('style');
    style.textContent = PLAYER_CSS;
    document.head.appendChild(style);

    if (!containerRef.current) return;

    playerRef.current = new Artplayer({
      container: containerRef.current,
      url: '${config.videoUrl}',
      autoplay: ${config.features.autoplay},
      muted: ${config.features.mutedStart},
      loop: ${config.features.loop},
      volume: 1,
      theme: '${config.theme.primaryAccent}',
      pip: ${config.features.pip},
      hotkey: ${config.features.keyboardShortcuts},
      setting: ${config.overlay.showSettingsMenu},
      contextmenu: ${config.features.contextMenu},
      miniProgressBar: true,${
        config.videoUrl.includes(".m3u8")
          ? `
      customType: {
        m3u8: (video, url) => {
          if (Hls.isSupported()) {
            const hls = new Hls();
            hls.loadSource(url);
            hls.attachMedia(video);
          } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = url;
          }
        },
      },`
          : ""
      }
    });

    return () => {
      playerRef.current?.destroy(true);
      document.head.removeChild(style);
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%', aspectRatio: '16/9' }} />;
}
`;
  }

  return `// VideoForge Studio — Vidstack React Component
// Generated: ${new Date().toISOString()}

import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/video.css';
import { MediaPlayer, MediaProvider, DefaultVideoLayout, defaultLayoutIcons } from '@vidstack/react';

const PLAYER_CSS = \`
${css}
\`;

export default function VidstackPlayerComponent() {
  return (
    <>
      <style>{PLAYER_CSS}</style>
      <MediaPlayer
        src="${config.videoUrl}"
        autoPlay={${config.features.autoplay}}
        muted={${config.features.mutedStart}}
        loop={${config.features.loop}}
        playsInline
      >
        <MediaProvider />
        <DefaultVideoLayout icons={defaultLayoutIcons} />
      </MediaPlayer>
    </>
  );
}
`;
}
