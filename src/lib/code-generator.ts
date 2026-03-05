import { EditorConfig } from "@/store/editor-store";

export function generateArtPlayerCode(config: EditorConfig) {
  const options = {
    container: ".artplayer-app",
    url: config.videoUrl,
    type: config.videoFormat === "auto" ? (config.videoUrl.includes(".m3u8") ? "m3u8" : "mp4") : config.videoFormat,
    poster: "https://artplayer.org/assets/sample/poster.jpg",
    title: config.overlay.showTitle ? "Custom Video Player" : "",
    volume: 0.5,
    isLive: config.features.liveStreamMode,
    muted: config.features.mutedStart,
    autoplay: config.features.autoplay,
    pip: config.features.pip,
    autoSize: true,
    autoMini: config.features.miniPlayer,
    screenshot: config.features.screenshot,
    setting: config.overlay.showSettingsMenu,
    loop: config.features.loop,
    flip: true,
    playbackRate: config.overlay.showSpeedMenu,
    aspectRatio: config.layout.aspectRatio !== "custom" ? config.layout.aspectRatio : `${config.layout.customAspectW}:${config.layout.customAspectH}`,
    fullscreen: true,
    fullscreenWeb: true,
    subtitleOffset: true,
    miniProgressBar: config.overlay.showProgressOnHover,
    mutex: true,
    backdrop: true,
    playsInline: true,
    autoPlayback: config.features.rememberPosition,
    airplay: config.overlay.showAirplayButton,
    theme: config.theme.primaryAccent,
    lang: "en",
    moreVideoAttr: {
      crossOrigin: "anonymous",
    },
    subtitle: {
      url: config.subtitleTracks.find(t => t.id === config.defaultSubtitle)?.url || "",
      type: "vtt",
      style: {
        color: config.theme.textColor,
        fontSize: `${config.typography.fontSize}px`,
      },
      encoding: "utf-8",
      escape: false,
    },
  };

  const jsCode = `
import Artplayer from 'artplayer';
import Hls from 'hls.js';

const art = new Artplayer({
  ${JSON.stringify(options, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/\\n/g, '\n  ')}
  customType: {
    m3u8: function (video, url) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(url);
        hls.attachMedia(video);
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = url;
      }
    },
  },
  controls: [
    {
      name: 'rewind',
      position: 'left',
      index: 10,
      html: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 17l-5-5 5-5M18 17l-5-5 5-5"/></svg>',
      tooltip: 'Rewind ${config.overlay.rewindFwdSeconds}s',
      click: function () {
        this.seek = this.currentTime - ${config.overlay.rewindFwdSeconds};
      },
      show: ${config.overlay.showRewindFwdButtons},
    },
    {
      name: 'forward',
      position: 'left',
      index: 11,
      html: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 17l5-5-5-5M6 17l5-5-5-5"/></svg>',
      tooltip: 'Forward ${config.overlay.rewindFwdSeconds}s',
      click: function () {
        this.seek = this.currentTime + ${config.overlay.rewindFwdSeconds};
      },
      show: ${config.overlay.showRewindFwdButtons},
    },
  ],
});
`.trim();

  const cssCode = `
.artplayer-app {
  width: ${config.layout.width};
  height: ${config.layout.height === "auto" ? "500px" : config.layout.height};
}

.art-video-container {
  background-color: #000 !important;
}

.art-progress-played {
  background-color: ${config.theme.progressBar} !important;
}

.art-progress-indicator {
  background-color: ${config.theme.primaryAccent} !important;
}

.art-control {
  color: ${config.theme.textColor} !important;
}

${config.glass.enabled ? `
.art-control-show {
  background-color: ${config.theme.controlsBg} !important;
  backdrop-filter: blur(${config.glass.blurAmount}px) !important;
  -webkit-backdrop-filter: blur(${config.glass.blurAmount}px) !important;
  opacity: ${config.glass.bgOpacity / 100} !important;
}
` : ""}
`.trim();

  const htmlCode = `
<!-- CSS Dependencies (add to head) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/artplayer/dist/artplayer.css">

<!-- Container -->
<div class="artplayer-app"></div>

<!-- JS Dependencies -->
<script src="https://cdn.jsdelivr.net/npm/artplayer/dist/artplayer.js"></script>
<script src="https://cdn.jsdelivr.net/npm/hls.js@latest/dist/hls.min.js"></script>
`.trim();

  return { js: jsCode, css: cssCode, html: htmlCode };
}

export function generateVidstackCode(config: EditorConfig) {
  const jsCode = `
import { MediaPlayer, MediaOutlet, MediaCommunitySkin } from '@vidstack/react';
import 'vidstack/styles/base.css';
import 'vidstack/styles/community-skin/video.css';

export function VideoPlayer() {
  return (
    <MediaPlayer
      src="${config.videoUrl}"
      title="Custom Video Player"
      autoplay={${config.features.autoplay}}
      muted={${config.features.mutedStart}}
      loop={${config.features.loop}}
      className="custom-player"
      crossorigin="anonymous"
    >
      <MediaOutlet>
        <MediaCommunitySkin />
      </MediaOutlet>
    </MediaPlayer>
  );
}
`.trim();

  const cssCode = `
.custom-player {
  --media-brand: ${config.theme.primaryAccent};
  --media-focus-ring: ${config.theme.primaryAccent}40;
  --media-slider-value-fill: ${config.theme.progressBar};
  --media-slider-value-bg: ${config.theme.bufferedBar};
  --media-tooltip-bg: ${config.theme.controlsBg};
  --media-tooltip-color: ${config.theme.textColor};
  --media-controls-bg: ${config.theme.controlsBg};
  --media-text-color: ${config.theme.textColor};
  
  width: ${config.layout.width};
  height: ${config.layout.height === "auto" ? "500px" : config.layout.height};
  aspect-ratio: ${config.layout.aspectRatio !== "custom" ? config.layout.aspectRatio : `${config.layout.customAspectW}/${config.layout.customAspectH}`};
}

.vds-player {
  background-color: #000 !important;
}

${config.glass.enabled ? `
.vds-controls {
  background-color: var(--media-controls-bg) !important;
  backdrop-filter: blur(${config.glass.blurAmount}px) !important;
  -webkit-backdrop-filter: blur(${config.glass.blurAmount}px) !important;
  opacity: ${config.glass.bgOpacity / 100} !important;
}
` : ""}
`.trim();

  const htmlCode = `
<!-- Vidstack 0.6.x usage -->
<div class="custom-player-container">
  <media-player 
    src="${config.videoUrl}" 
    autoplay="${config.features.autoplay}"
    muted="${config.features.mutedStart}"
    loop="${config.features.loop}"
  >
    <media-outlet>
      <media-community-skin></media-community-skin>
    </media-outlet>
  </media-player>
</div>

<!-- Add scripts and styles to your head -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vidstack@0.6.15/styles/base.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vidstack@0.6.15/styles/community-skin/video.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/vidstack@0.6.15/dist/cdn/prod.js"></script>
`.trim();

  return { js: jsCode, css: cssCode, html: htmlCode };
}
