"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import {
  Sun, Moon, Github, BookOpen, Zap, Film, Globe,
  Music, Layers, Code2, ArrowRight, Star
} from "lucide-react";

const PLAYERS = [
  {
    id: "artplayer",
    name: "ArtPlayer",
    description: "Feature-rich, fully customizable HTML5 video player with plugin system",
    tags: ["HLS", "DASH", "Subtitles", "Plugins", "Open Source"],
    icon: "🎨",
    color: "#f59e0b",
    stars: "4.2k",
    status: "Full Support",
  },
  {
    id: "vidstack",
    name: "Vidstack",
    description: "Modern React & web-component player built for performance and accessibility",
    tags: ["React", "HLS", "DASH", "A11y", "TypeScript"],
    icon: "⚡",
    color: "#3b82f6",
    stars: "2.8k",
    status: "Full Support",
  },
  {
    id: "videojs",
    name: "Video.js",
    description: "The OG open-source HTML5 video player — battle-tested across the web",
    tags: ["HLS", "DASH", "Plugins", "Open Source"],
    icon: "📺",
    color: "#6b7280",
    stars: "37k",
    status: "Coming Soon",
  },
  {
    id: "plyr",
    name: "Plyr",
    description: "Lightweight, accessible, and beautifully simple HTML5 media player",
    tags: ["Lightweight", "A11y", "YouTube", "Vimeo"],
    icon: "▶️",
    color: "#10b981",
    stars: "25k",
    status: "Coming Soon",
  },
  {
    id: "shaka",
    name: "Shaka Player",
    description: "Google's adaptive streaming player for DASH and HLS content",
    tags: ["DASH", "HLS", "DRM", "Google", "Adaptive"],
    icon: "🌊",
    color: "#8b5cf6",
    stars: "6.5k",
    status: "Coming Soon",
  },
  {
    id: "hlsjs",
    name: "HLS.js",
    description: "Pure JS HLS streaming engine — bring your own UI or use the minimal wrapper",
    tags: ["HLS", "Streaming", "Low-level", "Open Source"],
    icon: "📡",
    color: "#ef4444",
    stars: "14k",
    status: "Coming Soon",
  },
  {
    id: "jwplayer",
    name: "JW Player",
    description: "Enterprise-grade video platform used by thousands of publishers worldwide",
    tags: ["HLS", "DASH", "Ads", "Analytics", "Enterprise"],
    icon: "🏢",
    color: "#0ea5e9",
    stars: "N/A",
    status: "Coming Soon",
  },
  {
    id: "mediaelement",
    name: "MediaElement.js",
    description: "Cross-browser compatible HTML5 audio and video player",
    tags: ["Cross-browser", "Audio", "Subtitles", "Open Source"],
    icon: "🔀",
    color: "#f97316",
    stars: "8k",
    status: "Coming Soon",
  },
  {
    id: "flowplayer",
    name: "Flowplayer",
    description: "Clean, commercial-grade video player for professional deployments",
    tags: ["HLS", "DASH", "Commercial", "Analytics"],
    icon: "🌊",
    color: "#06b6d4",
    stars: "1.8k",
    status: "Coming Soon",
  },
];

const FEATURES = [
  { icon: <Layers size={18} />, label: "Multi-player support", desc: "9 player libraries in one studio" },
  { icon: <Zap size={18} />, label: "Live preview", desc: "Changes reflect instantly, ~300ms debounce" },
  { icon: <Code2 size={18} />, label: "Clean code export", desc: "CSS, JS config, HTML snippet, full bundle" },
  { icon: <Film size={18} />, label: "Demo streams built-in", desc: "HLS with subtitles, chapters, multi-quality" },
  { icon: <Music size={18} />, label: "Multi-track support", desc: "Subtitles, audio tracks, quality levels" },
  { icon: <Globe size={18} />, label: "Share via URL", desc: "Serialize editor state to shareable link" },
];

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-primary rounded flex items-center justify-center">
              <Film size={14} className="text-white" />
            </div>
            <span className="font-semibold text-sm tracking-tight">VideoForge Studio</span>
            <span className="text-xs text-muted-foreground border border-border px-1.5 py-0.5 rounded">
              v1.0
            </span>
          </div>
          <nav className="flex items-center gap-1">
            <Link
              href="/docs"
              className="vf-btn vf-btn-ghost text-xs"
            >
              <BookOpen size={13} />
              Docs
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="vf-btn vf-btn-ghost text-xs"
            >
              <Github size={13} />
              GitHub
            </a>
            <button
              onClick={toggleTheme}
              className="vf-btn vf-btn-ghost"
              title="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 border border-border rounded px-3 py-1.5 text-xs text-muted-foreground mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            ArtPlayer &amp; Vidstack fully integrated — live customization
          </div>
          <h1 className="text-4xl font-semibold tracking-tight mb-4 leading-tight">
            Customize Any Player.<br />
            <span className="text-primary">Export Clean Code.</span>
          </h1>
          <p className="text-muted-foreground text-base mb-8 leading-relaxed max-w-lg">
            A professional no-code studio for visually customizing open-source video players.
            Tweak every detail — icons, colors, overlays, controls — preview live, export production-ready CSS and JS.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/editor/artplayer"
              className="vf-btn vf-btn-primary text-sm px-5 py-2.5"
            >
              <Film size={14} />
              Open ArtPlayer Editor
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/editor/vidstack"
              className="vf-btn vf-btn-secondary text-sm px-5 py-2.5"
            >
              <Zap size={14} />
              Open Vidstack Editor
            </Link>
          </div>
        </div>

        {/* Feature strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {FEATURES.map((f, i) => (
            <div key={i} className="border border-border rounded p-3 bg-card">
              <div className="text-primary mb-2">{f.icon}</div>
              <div className="text-xs font-medium mb-0.5">{f.label}</div>
              <div className="text-xs text-muted-foreground">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Player grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-1">Choose a Player Library</h2>
          <p className="text-muted-foreground text-sm">
            Select a player to open its editor. ArtPlayer and Vidstack are fully supported.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLAYERS.map((player) => {
            const isSupported = player.status === "Full Support";
            return (
              <div
                key={player.id}
                className={`border border-border rounded bg-card p-5 transition-colors group relative ${
                  isSupported
                    ? "hover:border-primary/60 cursor-pointer"
                    : "opacity-60"
                }`}
              >
                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  {isSupported ? (
                    <span className="text-xs px-2 py-0.5 rounded bg-green-500/10 text-green-500 border border-green-500/20 font-medium">
                      Live
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                      Soon
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center text-xl shrink-0"
                    style={{ background: player.color + "20" }}
                  >
                    {player.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm">{player.name}</h3>
                      {player.stars !== "N/A" && (
                        <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                          <Star size={10} />
                          {player.stars}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed pr-8">
                      {player.description}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {player.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-1.5 py-0.5 border border-border rounded text-muted-foreground font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                {isSupported ? (
                  <Link
                    href={`/editor/${player.id}`}
                    className="vf-btn vf-btn-primary text-xs w-full justify-center mt-1"
                  >
                    Launch Editor
                    <ArrowRight size={12} />
                  </Link>
                ) : (
                  <button
                    disabled
                    className="vf-btn vf-btn-secondary text-xs w-full justify-center mt-1 opacity-50 cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-primary rounded flex items-center justify-center">
              <Film size={10} className="text-white" />
            </div>
            <span className="text-xs text-muted-foreground">
              VideoForge Studio — MIT License. Built for developers.
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/presets" className="hover:text-foreground transition-colors">Presets</Link>
            <Link href="/docs" className="hover:text-foreground transition-colors">Docs</Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors flex items-center gap-1">
              <Github size={12} /> GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
