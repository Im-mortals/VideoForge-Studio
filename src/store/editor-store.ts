import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type PlayerName =
  | "artplayer"
  | "vidstack"
  | "videojs"
  | "plyr"
  | "hlsjs"
  | "shaka"
  | "jwplayer"
  | "mediaelement"
  | "flowplayer";

export interface SubtitleTrack {
  id: string;
  label: string;
  lang: string;
  url: string;
  kind: "subtitles" | "captions" | "chapters" | "descriptions";
  default?: boolean;
}

export interface QualityLevel {
  id: string;
  label: string;
  url: string;
  bitrate?: number;
}

export interface AudioTrack {
  id: string;
  label: string;
  lang: string;
  url?: string;
}

export interface ThemeColors {
  primaryAccent: string;
  controlsBg: string;
  progressBar: string;
  bufferedBar: string;
  textColor: string;
  hoverColor: string;
  activeColor: string;
}

export interface LayoutConfig {
  width: string;
  height: string;
  aspectRatio: "16:9" | "4:3" | "21:9" | "custom";
  customAspectW: number;
  customAspectH: number;
  controlBarHeight: number;
  controlBarPosition: "bottom" | "top" | "overlay";
  fullscreenBtnPosition: "right" | "left" | "center";
}

export interface IconConfig {
  pack: "default" | "material" | "feather" | "phosphor" | "custom";
  size: number;
  strokeWidth: number;
  colorOverride: string | null;
  customSvgs: {
    play?: string;
    pause?: string;
    volume?: string;
    fullscreen?: string;
    pip?: string;
    setting?: string;
    screenshot?: string;
    loading?: string;
  };
}

export interface TypographyConfig {
  fontFamily: string;
  customFontUrl: string;
  fontSize: number;
  fontWeight: string;
  letterSpacing: number;
  showTimeDisplay: boolean;
  timeFormat: "mm:ss" | "hh:mm:ss";
  showDuration: boolean;
}

export interface GlassConfig {
  enabled: boolean;
  blurAmount: number;
  bgOpacity: number;
  borderRadius: number;
  shadowIntensity: number;
}

export interface EffectConfig {
  brightness: number;
  contrast: number;
  saturate: number;
  grayscale: number;
  invert: number;
  sepia: number;
  hueRotate: number;
  blur: number;
}

export interface AdConfig {
  enabled: boolean;
  vastUrl: string;
  skipOffset: number;
  adTagUrl?: string;
}

export interface Layer {
  id: string;
  type: "image" | "text" | "html";
  content: string;
  style: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center" | "custom";
  top?: string;
  left?: string;
  visible: boolean;
}

export interface ContextMenuItem {
  id: string;
  html: string;
  clickCode: string;
}

export interface ToastConfig {
  enabled: boolean;
  position: "top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right" | "center";
  bgColor: string;
  textColor: string;
  borderRadius: number;
  padding: number;
  borderWidth: number;
  borderColor: string;
  shadow: boolean;
  timeout: number;
  sampleMessage: string;
}

export interface FeatureFlags {
  autoplay: boolean;
  loop: boolean;
  mutedStart: boolean;
  keyboardShortcuts: boolean;
  contextMenu: boolean;
  dblClickFullscreen: boolean;
  scrollToSeek: boolean;
  pip: boolean;
  airplay: boolean;
  chromecast: boolean;
  screenshot: boolean;
  thumbnailPreviews: boolean;
  hotkeyOverlay: boolean;
  miniPlayer: boolean;
  theaterMode: boolean;
  playlistSupport: boolean;
  rememberVolume: boolean;
  rememberPosition: boolean;
  chaptersDisplay: boolean;
  chapterMarkers: boolean;
  liveStreamMode: boolean;
  dvrMode: boolean;
}

export interface CustomControl {
  id: string;
  name: string;
  position: "left" | "right";
  index: number;
  html: string;
  tooltip: string;
  style: string;
  clickCode: string;
}

export interface OverlayConfig {
  showPlayButton: boolean;
  showTitle: boolean;
  showVolumeOnHover: boolean;
  showProgressOnHover: boolean;
  controlsFadeDelay: number;
  showLoadingSpinner: boolean;
  loadingSpinnerStyle: "default" | "dots" | "bar" | "ring";
  showClickToPlay: boolean;
  showNextPrev: boolean;
  showAirplayButton: boolean;
  showChromecastButton: boolean;
  showPipButton: boolean;
  showScreenshotButton: boolean;
  showTheaterButton: boolean;
  showSpeedMenu: boolean;
  defaultPlaybackSpeed: number;
  speedOptions: number[];
  showQualityMenu: boolean;
  showSubtitleMenu: boolean;
  showAudioTrackMenu: boolean;
  showSettingsMenu: boolean;
  showRewindFwdButtons: boolean;
  rewindFwdSeconds: number;
  showLoopButton: boolean;
}

export interface EditorConfig {
  player: PlayerName;
  videoUrl: string;
  useDemoVideo: boolean;
  videoFormat: "auto" | "mp4" | "m3u8" | "webm" | "dash";
  subtitleTracks: SubtitleTrack[];
  defaultSubtitle: string | null;
  qualityLevels: QualityLevel[];
  autoQuality: boolean;
  defaultQuality: string | null;
  audioTracks: AudioTrack[];
  defaultAudio: string | null;
  theme: ThemeColors;
  layout: LayoutConfig;
  icons: IconConfig;
  typography: TypographyConfig;
  glass: GlassConfig;
  effects: EffectConfig;
  ads: AdConfig;
  layers: Layer[];
  contextMenuItems: ContextMenuItem[];
  toast: ToastConfig;
  features: FeatureFlags;
  overlay: OverlayConfig;
  customControls: CustomControl[];
  advancedJson: string;
  playerVersion: string;
}

export const DEMO_VIDEO_URL = "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8";
export const DEMO_MP4_URL = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export const DEFAULT_CONFIG: EditorConfig = {
  player: "artplayer",
  videoUrl: DEMO_MP4_URL,
  useDemoVideo: true,
  videoFormat: "auto",
  subtitleTracks: [
    {
      id: "sub-en",
      label: "English",
      lang: "en",
      url: "https://bitdash-a.akamaihd.net/content/sintel/subtitles/subtitles_en.vtt",
      kind: "subtitles",
      default: true,
    },
    {
      id: "sub-de",
      label: "Deutsch",
      lang: "de",
      url: "https://bitdash-a.akamaihd.net/content/sintel/subtitles/subtitles_de.vtt",
      kind: "subtitles",
    },
    {
      id: "sub-es",
      label: "Español",
      lang: "es",
      url: "https://bitdash-a.akamaihd.net/content/sintel/subtitles/subtitles_es.vtt",
      kind: "subtitles",
    },
  ],
  defaultSubtitle: "sub-en",
  qualityLevels: [
    { id: "q-1080", label: "1080p", url: "" },
    { id: "q-720", label: "720p", url: "" },
    { id: "q-480", label: "480p", url: "" },
    { id: "q-360", label: "360p", url: "" },
  ],
  autoQuality: true,
  defaultQuality: "q-720",
  audioTracks: [
    { id: "aud-en", label: "English", lang: "en" },
    { id: "aud-es", label: "Spanish", lang: "es" },
  ],
  defaultAudio: "aud-en",
  theme: {
    primaryAccent: "#3b82f6",
    controlsBg: "rgba(0,0,0,0.75)",
    progressBar: "#3b82f6",
    bufferedBar: "rgba(255,255,255,0.3)",
    textColor: "#ffffff",
    hoverColor: "rgba(255,255,255,0.1)",
    activeColor: "#3b82f6",
  },
  layout: {
    width: "100%",
    height: "auto",
    aspectRatio: "16:9",
    customAspectW: 16,
    customAspectH: 9,
    controlBarHeight: 44,
    controlBarPosition: "bottom",
    fullscreenBtnPosition: "right",
  },
  icons: {
    pack: "default",
    size: 22,
    strokeWidth: 1.5,
    colorOverride: null,
    customSvgs: {},
  },
  typography: {
    fontFamily: "inherit",
    customFontUrl: "",
    fontSize: 13,
    fontWeight: "400",
    letterSpacing: 0,
    showTimeDisplay: true,
    timeFormat: "mm:ss",
    showDuration: true,
  },
  glass: {
    enabled: false,
    blurAmount: 8,
    bgOpacity: 70,
    borderRadius: 0,
    shadowIntensity: 0,
  },
  effects: {
    brightness: 100,
    contrast: 100,
    saturate: 100,
    grayscale: 0,
    invert: 0,
    sepia: 0,
    hueRotate: 0,
    blur: 0,
  },
  ads: {
    enabled: false,
    vastUrl: "",
    skipOffset: 5,
  },
  layers: [],
  contextMenuItems: [
    { id: "menu-version", html: "Custom Player v2.0", clickCode: "art.notice.show = 'Custom Player v2.0';" }
  ],
  toast: {
    enabled: true,
    position: "bottom-right",
    bgColor: "rgba(0,0,0,0.85)",
    textColor: "#ffffff",
    borderRadius: 4,
    padding: 10,
    borderWidth: 0,
    borderColor: "transparent",
    shadow: true,
    timeout: 2000,
    sampleMessage: "Settings applied",
  },
  features: {
    autoplay: false,
    loop: false,
    mutedStart: false,
    keyboardShortcuts: true,
    contextMenu: true,
    dblClickFullscreen: true,
    scrollToSeek: false,
    pip: true,
    airplay: false,
    chromecast: false,
    screenshot: false,
    thumbnailPreviews: false,
    hotkeyOverlay: false,
    miniPlayer: false,
    theaterMode: true,
    playlistSupport: false,
    rememberVolume: true,
    rememberPosition: false,
    chaptersDisplay: true,
    chapterMarkers: true,
    liveStreamMode: false,
    dvrMode: false,
  },
  overlay: {
    showPlayButton: true,
    showTitle: false,
    showVolumeOnHover: true,
    showProgressOnHover: true,
    controlsFadeDelay: 3000,
    showLoadingSpinner: true,
    loadingSpinnerStyle: "default",
    showClickToPlay: true,
    showNextPrev: false,
    showAirplayButton: false,
    showChromecastButton: false,
    showPipButton: true,
    showScreenshotButton: false,
    showTheaterButton: true,
    showSpeedMenu: true,
    defaultPlaybackSpeed: 1,
    speedOptions: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2],
    showQualityMenu: true,
    showSubtitleMenu: true,
    showAudioTrackMenu: true,
    showSettingsMenu: true,
    showRewindFwdButtons: true,
    rewindFwdSeconds: 10,
    showLoopButton: false,
  },
  customControls: [],
  advancedJson: JSON.stringify({ preload: "metadata" }, null, 2),
  playerVersion: "latest",
};

interface HistoryEntry {
  config: EditorConfig;
  timestamp: number;
}

interface EditorStore {
  config: EditorConfig;
  history: HistoryEntry[];
  historyIndex: number;
  activePanel: "settings" | "export" | "compare";
  previewDevice: "browser" | "mobile" | "tablet" | "desktop" | "tv";
  previewBg: "dark" | "light";
  compareConfig: EditorConfig | null;
  compareMode: boolean;
  devMode: boolean;

  // Actions
  updateConfig: (partial: Partial<EditorConfig>) => void;
  updateTheme: (partial: Partial<ThemeColors>) => void;
  updateLayout: (partial: Partial<LayoutConfig>) => void;
  updateIcons: (partial: Partial<IconConfig>) => void;
  updateTypography: (partial: Partial<TypographyConfig>) => void;
  updateGlass: (partial: Partial<GlassConfig>) => void;
  updateEffects: (partial: Partial<EffectConfig>) => void;
  updateAds: (partial: Partial<AdConfig>) => void;
  updateToast: (partial: Partial<ToastConfig>) => void;
  updateFeatures: (partial: Partial<FeatureFlags>) => void;
  updateOverlay: (partial: Partial<OverlayConfig>) => void;

  addSubtitleTrack: (track: SubtitleTrack) => void;
  removeSubtitleTrack: (id: string) => void;
  addQualityLevel: (q: QualityLevel) => void;
  removeQualityLevel: (id: string) => void;
  addAudioTrack: (t: AudioTrack) => void;
  removeAudioTrack: (id: string) => void;
  
  addCustomControl: (control: CustomControl) => void;
  removeCustomControl: (id: string) => void;
  updateCustomControl: (id: string, partial: Partial<CustomControl>) => void;

  addLayer: (layer: Layer) => void;
  removeLayer: (id: string) => void;
  updateLayer: (id: string, partial: Partial<Layer>) => void;

  addContextMenuItem: (item: ContextMenuItem) => void;
  removeContextMenuItem: (id: string) => void;
  updateContextMenuItem: (id: string, partial: Partial<ContextMenuItem>) => void;

  undo: () => void;
  redo: () => void;

  setPlayer: (player: PlayerName) => void;
  resetConfig: () => void;
  loadPreset: (preset: Partial<EditorConfig>) => void;
  saveToHistory: () => void;

  setPreviewDevice: (d: EditorStore["previewDevice"]) => void;
  setPreviewBg: (bg: "dark" | "light") => void;
  toggleCompareMode: () => void;
  setDevMode: (v: boolean) => void;
  setActivePanel: (p: EditorStore["activePanel"]) => void;
  getShareUrl: () => string;
}

export const useEditorStore = create<EditorStore>()(
  subscribeWithSelector((set, get) => ({
    config: DEFAULT_CONFIG,
    history: [{ config: DEFAULT_CONFIG, timestamp: Date.now() }],
    historyIndex: 0,
    activePanel: "settings",
    previewDevice: "browser",
    previewBg: "dark",
    compareConfig: null,
    compareMode: false,
    devMode: false,

    saveToHistory: () => {
      const { history, historyIndex, config } = get();
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push({ config: structuredClone(config), timestamp: Date.now() });
      if (newHistory.length > 50) newHistory.shift();
      set({ history: newHistory, historyIndex: newHistory.length - 1 });
    },

    updateConfig: (partial) => {
      set(s => ({ config: { ...s.config, ...partial } }));
      get().saveToHistory();
    },

    updateTheme: (partial) => {
      set(s => ({ config: { ...s.config, theme: { ...s.config.theme, ...partial } } }));
      get().saveToHistory();
    },

    updateLayout: (partial) => {
      set(s => ({ config: { ...s.config, layout: { ...s.config.layout, ...partial } } }));
      get().saveToHistory();
    },

    updateIcons: (partial) => {
      set(s => ({ config: { ...s.config, icons: { ...s.config.icons, ...partial } } }));
      get().saveToHistory();
    },

    updateTypography: (partial) => {
      set(s => ({ config: { ...s.config, typography: { ...s.config.typography, ...partial } } }));
      get().saveToHistory();
    },

    updateGlass: (partial) => {
      set(s => ({ config: { ...s.config, glass: { ...s.config.glass, ...partial } } }));
      get().saveToHistory();
    },

    updateEffects: (partial) => {
      set(s => ({ config: { ...s.config, effects: { ...s.config.effects, ...partial } } }));
      get().saveToHistory();
    },

    updateAds: (partial) => {
      set(s => ({ config: { ...s.config, ads: { ...s.config.ads, ...partial } } }));
      get().saveToHistory();
    },

    updateToast: (partial) => {
      set(s => ({ config: { ...s.config, toast: { ...s.config.toast, ...partial } } }));
      get().saveToHistory();
    },

    updateFeatures: (partial) => {
      set(s => ({ config: { ...s.config, features: { ...s.config.features, ...partial } } }));
      get().saveToHistory();
    },

    updateOverlay: (partial) => {
      set(s => ({ config: { ...s.config, overlay: { ...s.config.overlay, ...partial } } }));
      get().saveToHistory();
    },

    addSubtitleTrack: (track) => {
      set(s => ({ config: { ...s.config, subtitleTracks: [...s.config.subtitleTracks, track] } }));
      get().saveToHistory();
    },
    removeSubtitleTrack: (id) => {
      set(s => ({ config: { ...s.config, subtitleTracks: s.config.subtitleTracks.filter(t => t.id !== id) } }));
      get().saveToHistory();
    },

    addQualityLevel: (q) => {
      set(s => ({ config: { ...s.config, qualityLevels: [...s.config.qualityLevels, q] } }));
      get().saveToHistory();
    },
    removeQualityLevel: (id) => {
      set(s => ({ config: { ...s.config, qualityLevels: s.config.qualityLevels.filter(q => q.id !== id) } }));
      get().saveToHistory();
    },

    addAudioTrack: (t) => {
      set(s => ({ config: { ...s.config, audioTracks: [...s.config.audioTracks, t] } }));
      get().saveToHistory();
    },
    removeAudioTrack: (id) => {
      set(s => ({ config: { ...s.config, audioTracks: s.config.audioTracks.filter(a => a.id !== id) } }));
      get().saveToHistory();
    },

    addCustomControl: (control) => {
      set(s => ({ config: { ...s.config, customControls: [...s.config.customControls, control] } }));
      get().saveToHistory();
    },
    removeCustomControl: (id) => {
      set(s => ({ config: { ...s.config, customControls: s.config.customControls.filter(c => c.id !== id) } }));
      get().saveToHistory();
    },
    updateCustomControl: (id, partial) => {
      set(s => ({
        config: {
          ...s.config,
          customControls: s.config.customControls.map(c => c.id === id ? { ...c, ...partial } : c)
        }
      }));
      get().saveToHistory();
    },

    addLayer: (layer) => {
      set(s => ({ config: { ...s.config, layers: [...s.config.layers, layer] } }));
      get().saveToHistory();
    },
    removeLayer: (id) => {
      set(s => ({ config: { ...s.config, layers: s.config.layers.filter(l => l.id !== id) } }));
      get().saveToHistory();
    },
    updateLayer: (id, partial) => {
      set(s => ({
        config: {
          ...s.config,
          layers: s.config.layers.map(l => l.id === id ? { ...l, ...partial } : l)
        }
      }));
      get().saveToHistory();
    },

    addContextMenuItem: (item) => {
      set(s => ({ config: { ...s.config, contextMenuItems: [...s.config.contextMenuItems, item] } }));
      get().saveToHistory();
    },
    removeContextMenuItem: (id) => {
      set(s => ({ config: { ...s.config, contextMenuItems: s.config.contextMenuItems.filter(i => i.id !== id) } }));
      get().saveToHistory();
    },
    updateContextMenuItem: (id, partial) => {
      set(s => ({
        config: {
          ...s.config,
          contextMenuItems: s.config.contextMenuItems.map(i => i.id === id ? { ...i, ...partial } : i)
        }
      }));
      get().saveToHistory();
    },

    undo: () => {
      const { historyIndex, history } = get();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        set({ config: structuredClone(history[newIndex].config), historyIndex: newIndex });
      }
    },

    redo: () => {
      const { historyIndex, history } = get();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        set({ config: structuredClone(history[newIndex].config), historyIndex: newIndex });
      }
    },

    setPlayer: (player) => {
      set(s => ({ config: { ...s.config, player } }));
      get().saveToHistory();
    },

    resetConfig: () => {
      set({ config: structuredClone(DEFAULT_CONFIG), history: [{ config: DEFAULT_CONFIG, timestamp: Date.now() }], historyIndex: 0 });
    },

    loadPreset: (preset) => {
      set(s => ({ config: { ...s.config, ...preset } }));
      get().saveToHistory();
    },

    setPreviewDevice: (d) => set({ previewDevice: d }),
    setPreviewBg: (bg) => set({ previewBg: bg }),
    toggleCompareMode: () => set(s => {
      if (!s.compareMode) {
        return { compareMode: true, compareConfig: structuredClone(s.config) };
      }
      return { compareMode: false, compareConfig: null };
    }),
    setDevMode: (v) => set({ devMode: v }),
    setActivePanel: (p) => set({ activePanel: p }),

    getShareUrl: () => {
      const { config } = get();
      const encoded = btoa(JSON.stringify(config));
      return `${window.location.origin}/editor/${config.player}?state=${encoded}`;
    },
  }))
);
