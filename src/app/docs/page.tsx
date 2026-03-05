"use client";

import Link from "next/link";
import { 
  ChevronLeft, 
  Film, 
  BookOpen, 
  Check,
  ExternalLink,
  Code2,
  Cpu,
  Globe,
  Monitor,
  Github
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="vf-btn vf-btn-ghost h-8 w-8 p-0">
              <ChevronLeft size={16} />
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary rounded flex items-center justify-center">
                <BookOpen size={14} className="text-white" />
              </div>
              <span className="font-semibold text-sm tracking-tight">Documentation</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="vf-btn vf-btn-ghost text-xs">
              <Github size={13} />
              GitHub
            </a>
            <Link href="/editor/artplayer" className="vf-btn vf-btn-primary text-xs h-8">
              Open Editor
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-6">Getting Started</h1>
          <p className="text-lg text-muted-foreground mb-12">
            VideoForge Studio is a professional no-code customization tool for open-source video players. 
            Design your player's UI visually and export production-ready code in seconds.
          </p>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Cpu size={20} className="text-primary" /> Supported Players
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-border rounded-lg p-4 bg-card">
                <h3 className="font-semibold mb-2">ArtPlayer</h3>
                <p className="text-xs text-muted-foreground mb-4">Highly customizable HTML5 player with a rich plugin ecosystem.</p>
                <ul className="space-y-1 text-xs">
                  <li className="flex items-center gap-2"><Check size={12} className="text-green-500" /> HLS/DASH Support</li>
                  <li className="flex items-center gap-2"><Check size={12} className="text-green-500" /> Advanced Plugins</li>
                  <li className="flex items-center gap-2"><Check size={12} className="text-green-500" /> High Performance</li>
                </ul>
              </div>
              <div className="border border-border rounded-lg p-4 bg-card">
                <h3 className="font-semibold mb-2">Vidstack</h3>
                <p className="text-xs text-muted-foreground mb-4">Modern React-based player built for accessibility and performance.</p>
                <ul className="space-y-1 text-xs">
                  <li className="flex items-center gap-2"><Check size={12} className="text-green-500" /> React / Web Components</li>
                  <li className="flex items-center gap-2"><Check size={12} className="text-green-500" /> A11y Focused</li>
                  <li className="flex items-center gap-2"><Check size={12} className="text-green-500" /> Modern CSS Variables</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Code2 size={20} className="text-primary" /> How it Works
            </h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">1</div>
                <div>
                  <h3 className="font-semibold mb-1">Select your player</h3>
                  <p className="text-sm text-muted-foreground">Choose from our supported library list on the home page. Each player has its own specific customization options.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">2</div>
                <div>
                  <h3 className="font-semibold mb-1">Customize visually</h3>
                  <p className="text-sm text-muted-foreground">Use the left sidebar to tweak colors, icons, layouts, and features. The center preview updates in real-time (~300ms debounce).</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">3</div>
                <div>
                  <h3 className="font-semibold mb-1">Export your code</h3>
                  <p className="text-sm text-muted-foreground">Open the Export panel to get clean, commented CSS and JS configuration. You can also download a standalone HTML bundle.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Globe size={20} className="text-primary" /> Supported Formats
            </h2>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-2 pr-4 font-semibold">Format</th>
                  <th className="py-2 pr-4 font-semibold">Extension</th>
                  <th className="py-2 pr-4 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-4">HLS</td>
                  <td className="py-3 pr-4 font-mono">.m3u8</td>
                  <td className="py-3 pr-4">Adaptive bitrate streaming. Supported via hls.js.</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-4">MPEG-DASH</td>
                  <td className="py-3 pr-4 font-mono">.mpd</td>
                  <td className="py-3 pr-4">Supported via dash.js (coming soon to Vidstack).</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-4">Standard Video</td>
                  <td className="py-3 pr-4 font-mono">.mp4, .webm</td>
                  <td className="py-3 pr-4">Native browser playback.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">FAQ</h2>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-1">Is this tool free?</h4>
                <p className="text-sm text-muted-foreground">Yes, VideoForge Studio is an open-source project released under the MIT license. You can use it for personal and commercial projects.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Does it support DRM?</h4>
                <p className="text-sm text-muted-foreground">While the underlying players (like Shaka or Vidstack) support DRM, this studio focuses on visual customization. You'll need to add your DRM configuration manually in the exported JS.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Can I save my projects?</h4>
                <p className="text-sm text-muted-foreground">Currently, we support saving to local storage and sharing via URL. Cloud accounts are on our roadmap for v2.0.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Film size={12} className="text-white" />
              </div>
              <span className="font-semibold text-sm tracking-tight">VideoForge Studio</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Professional video player customization for modern web development. Built for UI engineers and product teams.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider">Product</h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><Link href="/" className="hover:text-primary">Home</Link></li>
                <li><Link href="/presets" className="hover:text-primary">Presets</Link></li>
                <li><Link href="/editor/artplayer" className="hover:text-primary">ArtPlayer Editor</Link></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider">Resources</h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">GitHub</a></li>
                <li><Link href="/docs" className="hover:text-primary">Documentation</Link></li>
                <li><a href="#" className="hover:text-primary">Changelog</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-border px-6 py-8">
           <p className="text-[10px] text-center text-muted-foreground">
             © 2026 VideoForge Studio. Released under MIT License. All player libraries belong to their respective owners.
           </p>
        </div>
      </footer>
    </div>
  );
}
