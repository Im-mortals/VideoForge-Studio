"use client";

import Link from "next/link";
import { useEditorStore, DEFAULT_CONFIG, EditorConfig } from "@/store/editor-store";
import { 
  ChevronLeft, 
  Film, 
  Zap, 
  Sparkles, 
  Layers, 
  Palette,
  ArrowRight,
  Heart,
  Search,
  Plus,
  Github
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/theme-provider";

const PRESETS: { id: string; name: string; player: "artplayer" | "vidstack"; config: Partial<EditorConfig>; description: string; colors: string[] }[] = [
  {
    id: "dark-cinema",
    name: "Dark Cinema",
    player: "artplayer",
    description: "Classic cinematic look with amber accents and deep blacks.",
    colors: ["#000000", "#f59e0b"],
    config: {
      theme: {
        ...DEFAULT_CONFIG.theme,
        primaryAccent: "#f59e0b",
        controlsBg: "rgba(0,0,0,0.9)",
        progressBar: "#f59e0b",
      },
      glass: { ...DEFAULT_CONFIG.glass, enabled: false }
    }
  },
  {
    id: "minimal-white",
    name: "Minimal White",
    player: "artplayer",
    description: "Ultra-clean aesthetic with white controls and subtle blurs.",
    colors: ["#ffffff", "#3b82f6"],
    config: {
      theme: {
        ...DEFAULT_CONFIG.theme,
        primaryAccent: "#3b82f6",
        controlsBg: "rgba(255,255,255,0.85)",
        textColor: "#111111",
        progressBar: "#3b82f6",
      },
      glass: { ...DEFAULT_CONFIG.glass, enabled: true, blurAmount: 12, bgOpacity: 85 }
    }
  },
  {
    id: "neon-gaming",
    name: "Neon Gaming",
    player: "vidstack",
    description: "Vibrant pink and cyan theme for gaming and entertainment.",
    colors: ["#ec4899", "#06b6d4"],
    config: {
      theme: {
        ...DEFAULT_CONFIG.theme,
        primaryAccent: "#ec4899",
        controlsBg: "rgba(15,23,42,0.8)",
        progressBar: "#ec4899",
      },
      glass: { ...DEFAULT_CONFIG.glass, enabled: true, blurAmount: 4, bgOpacity: 80 }
    }
  },
  {
    id: "corporate-clean",
    name: "Corporate Clean",
    player: "vidstack",
    description: "Professional blue and grey palette for enterprise deployments.",
    colors: ["#1e293b", "#3b82f6"],
    config: {
      theme: {
        ...DEFAULT_CONFIG.theme,
        primaryAccent: "#3b82f6",
        controlsBg: "rgba(30,41,59,0.9)",
        progressBar: "#3b82f6",
      },
      glass: { ...DEFAULT_CONFIG.glass, enabled: false }
    }
  },
  {
    id: "glass-modern",
    name: "Glass Modern",
    player: "artplayer",
    description: "Heavy backdrop-filter blur for a premium macOS-like feel.",
    colors: ["rgba(255,255,255,0.1)", "#10b981"],
    config: {
      theme: {
        ...DEFAULT_CONFIG.theme,
        primaryAccent: "#10b981",
        controlsBg: "rgba(0,0,0,0.4)",
        progressBar: "#10b981",
      },
      glass: { ...DEFAULT_CONFIG.glass, enabled: true, blurAmount: 20, bgOpacity: 40 }
    }
  }
];

export default function PresetsPage() {
  const { loadPreset } = useEditorStore();
  const [searchTerm, setSearchTerm] = useState("");
  const { theme } = useTheme();

  const filteredPresets = PRESETS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.player.includes(searchTerm.toLowerCase())
  );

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
                <Sparkles size={14} className="text-white" />
              </div>
              <span className="font-semibold text-sm tracking-tight">Preset Gallery</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative hidden sm:block">
               <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
               <input 
                 type="text" 
                 placeholder="Search presets..." 
                 className="bg-muted/50 border border-border rounded-md pl-8 pr-3 py-1.5 text-xs w-64 focus:outline-none focus:ring-1 focus:ring-primary/50"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
             </div>
             <Button variant="default" size="sm" className="text-xs h-8 gap-1.5">
               <Plus size={14} />
               Create New
             </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Ready-to-use Styles</h1>
          <p className="text-muted-foreground">
            Hand-crafted player presets to jumpstart your customization process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPresets.map((preset) => (
            <div 
              key={preset.id} 
              className="group border border-border rounded-lg bg-card overflow-hidden hover:border-primary/50 transition-all hover:shadow-xl"
            >
              {/* Preview Thumbnail placeholder */}
              <div className="aspect-video bg-neutral-900 relative flex items-center justify-center p-4">
                <div 
                  className="w-full h-1/3 rounded-md shadow-2xl flex flex-col justify-end p-2 relative overflow-hidden"
                  style={{ 
                    backgroundColor: preset.config.theme?.controlsBg || "rgba(0,0,0,0.7)",
                    backdropFilter: preset.config.glass?.enabled ? `blur(${preset.config.glass.blurAmount}px)` : "none"
                  }}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: preset.config.theme?.primaryAccent }} />
                      <div className="w-4 h-0.5 mt-0.5 bg-white/20 rounded-full" />
                    </div>
                    <div className="w-1 h-1 bg-white/40 rounded-full" />
                  </div>
                  <div className="w-full h-0.5 bg-white/10 mt-2 rounded-full overflow-hidden">
                    <div className="h-full w-1/2" style={{ backgroundColor: preset.config.theme?.progressBar }} />
                  </div>
                </div>
                
                {/* Overlay Badge */}
                <div className="absolute top-3 left-3 flex gap-1">
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/50 text-white/70 border border-white/10 uppercase font-mono">
                    {preset.player}
                  </span>
                </div>
                
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Link 
                    href={`/editor/${preset.player}`} 
                    onClick={() => loadPreset(preset.config)}
                    className="vf-btn vf-btn-primary rounded-full px-6 shadow-2xl scale-90 group-hover:scale-100 transition-transform"
                   >
                     Use Preset
                   </Link>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm">{preset.name}</h3>
                  <div className="flex gap-1">
                    {preset.colors.map((c, i) => (
                      <div key={i} className="w-2.5 h-2.5 rounded-full border border-white/10" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {preset.description}
                </p>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1"><Heart size={10} /> 128</span>
                      <span className="flex items-center gap-1"><Layers size={10} /> v1.0</span>
                   </div>
                   <Link 
                    href={`/editor/${preset.player}`} 
                    onClick={() => loadPreset(preset.config)}
                    className="text-xs font-medium text-primary flex items-center gap-1 hover:underline"
                   >
                    Edit <ArrowRight size={12} />
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* User Presets Section */}
        <div className="mt-20 border-t border-border pt-12">
           <div className="flex items-center justify-between mb-8">
             <div>
               <h2 className="text-xl font-semibold mb-1">My Presets</h2>
               <p className="text-sm text-muted-foreground">Presets you've saved during your sessions.</p>
             </div>
           </div>
           
           <div className="bg-muted/30 border border-dashed border-border rounded-xl p-12 flex flex-col items-center text-center">
             <div className="w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center mb-4 text-muted-foreground">
               <Plus size={24} />
             </div>
             <p className="text-xs text-muted-foreground max-w-[200px]">
               You haven't saved any custom presets yet. Start customizing in the editor to see them here.
             </p>
           </div>
        </div>
      </main>

      <footer className="border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-muted-foreground">
           <div className="flex items-center gap-2">
             <div className="w-5 h-5 bg-primary rounded flex items-center justify-center">
               <Film size={10} className="text-white" />
             </div>
             <span>VideoForge Studio — Customizable Video Players</span>
           </div>
           <div className="flex items-center gap-6">
             <Link href="/docs" className="hover:text-foreground">Documentation</Link>
             <Link href="/" className="hover:text-foreground">Home</Link>
             <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
           </div>
        </div>
      </footer>
    </div>
  );
}
