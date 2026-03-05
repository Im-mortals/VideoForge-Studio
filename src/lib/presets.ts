import { EditorConfig } from "@/store/editor-store";

export interface Preset {
  id: string;
  name: string;
  description: string;
  player: "artplayer" | "vidstack";
  config: Partial<EditorConfig>;
  thumbnail: string;
}

export const PRESETS: Preset[] = [
  {
    id: "netflix-dark",
    name: "Netflix Dark",
    description: "Sleek dark theme with iconic red accent and minimal controls",
    player: "artplayer",
    config: {
      theme: {
        primaryAccent: "#e50914",
        controlsBg: "rgba(0,0,0,0.85)",
        progressBar: "#e50914",
        bufferedBar: "rgba(255,255,255,0.2)",
        textColor: "#ffffff",
        hoverColor: "rgba(229, 9, 20, 0.1)",
        activeColor: "#e50914",
      },
      glass: { enabled: true, blurAmount: 10, bgOpacity: 80, borderRadius: 0, shadowIntensity: 10 },
    },
    thumbnail: "🍿",
  },
  {
    id: "minimal-glass",
    name: "Minimalist Glass",
    description: "Heavy blur with high transparency and ultra-thin control bar",
    player: "vidstack",
    config: {
      glass: { enabled: true, blurAmount: 16, bgOpacity: 50, borderRadius: 8, shadowIntensity: 5 },
      theme: {
        primaryAccent: "#ffffff",
        controlsBg: "rgba(255,255,255,0.1)",
        progressBar: "#ffffff",
        bufferedBar: "rgba(255,255,255,0.2)",
        textColor: "#ffffff",
        hoverColor: "rgba(255,255,255,0.2)",
        activeColor: "#ffffff",
      },
    },
    thumbnail: "💎",
  },
  {
    id: "cyberpunk",
    name: "Neon Cyberpunk",
    description: "Vibrant pink and cyan glows with thick borders",
    player: "artplayer",
    config: {
      theme: {
        primaryAccent: "#ff00ff",
        controlsBg: "rgba(10, 10, 30, 0.9)",
        progressBar: "#00ffff",
        bufferedBar: "rgba(255, 0, 255, 0.2)",
        textColor: "#00ffff",
        hoverColor: "rgba(255, 0, 255, 0.1)",
        activeColor: "#ff00ff",
      },
      layout: {
        controlBarHeight: 50,
        aspectRatio: "16:9",
        width: "100%",
        height: "auto",
        customAspectH: 9,
        customAspectW: 16,
        controlBarPosition: "bottom",
        fullscreenBtnPosition: "right",
      }
    },
    thumbnail: "🌆",
  },
  {
    id: "youtube-classic",
    name: "Classic Tube",
    description: "The familiar look of the world's largest video platform",
    player: "vidstack",
    config: {
      theme: {
        primaryAccent: "#ff0000",
        controlsBg: "rgba(0,0,0,0.7)",
        progressBar: "#ff0000",
        bufferedBar: "rgba(255,255,255,0.3)",
        textColor: "#ffffff",
        hoverColor: "rgba(255,255,255,0.1)",
        activeColor: "#ff0000",
      },
    },
    thumbnail: "📺",
  },
];
