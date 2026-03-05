"use client";

import { useEditorStore } from "@/store/editor-store";
import { 
  Monitor, Smartphone, Tablet, 
  Share2, Code2, Zap, Search,
  Bug, Undo, Redo, Info
} from "lucide-react";
import { ArtPlayerAdapter } from "./players/artplayer-adapter";
import { VidstackAdapter } from "./players/vidstack-adapter";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function Preview() {
  const { 
    config, 
    previewDevice, 
    setPreviewDevice, 
    previewBg, 
    setPreviewBg,
    undo,
    redo,
    historyIndex,
    history,
    devMode,
    setDevMode,
    activePanel,
    setActivePanel,
    getShareUrl
  } = useEditorStore();

  const containerRef = useRef<HTMLDivElement>(null);

  const copyShareUrl = () => {
    const url = getShareUrl();
    navigator.clipboard.writeText(url);
    toast.success("Share URL copied to clipboard!");
  };

  const deviceWidths = {
    browser: "100%",
    mobile: "375px",
    tablet: "768px",
    desktop: "1280px",
    tv: "1920px",
  };

  return (
    <div className="flex flex-col h-full bg-background relative" ref={containerRef}>
      {/* Top Toolbar */}
      <div className="h-12 border-b border-border px-4 flex items-center justify-between bg-card shrink-0">
        <div className="flex items-center gap-2">
          <Tabs value={previewDevice} onValueChange={(v) => setPreviewDevice(v as any)}>
            <TabsList className="h-8 p-1 bg-muted/50 border border-border">
              <TabsTrigger value="browser" className="h-6 px-2 text-[10px] gap-1.5">
                <Monitor size={12} />
                Browser
              </TabsTrigger>
              <TabsTrigger value="mobile" className="h-6 px-2 text-[10px] gap-1.5">
                <Smartphone size={12} />
                Mobile
              </TabsTrigger>
              <TabsTrigger value="tablet" className="h-6 px-2 text-[10px] gap-1.5">
                <Tablet size={12} />
                Tablet
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          <div className="h-4 w-[1px] bg-border mx-1" />
          
          <div className="flex items-center gap-1">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8" 
                    onClick={undo}
                    disabled={historyIndex === 0}
                  >
                    <Undo size={14} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="text-[10px]">Undo</TooltipContent>
              </Tooltip>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8" 
                    onClick={redo}
                    disabled={historyIndex === history.length - 1}
                  >
                    <Redo size={14} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="text-[10px]">Redo</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-muted/30 rounded-md p-0.5 border border-border">
            <Button 
              variant={previewBg === "dark" ? "secondary" : "ghost"} 
              size="icon" 
              className="h-7 w-7" 
              onClick={() => setPreviewBg("dark")}
            >
              <div className="w-3 h-3 rounded-full bg-neutral-900 border border-white/20" />
            </Button>
            <Button 
              variant={previewBg === "light" ? "secondary" : "ghost"} 
              size="icon" 
              className="h-7 w-7" 
              onClick={() => setPreviewBg("light")}
            >
              <div className="w-3 h-3 rounded-full bg-white border border-black/10" />
            </Button>
          </div>

          <div className="h-4 w-[1px] bg-border mx-1" />

          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 text-xs gap-2"
            onClick={copyShareUrl}
          >
            <Share2 size={13} />
            Share
          </Button>

          <Button 
            variant={activePanel === "export" ? "secondary" : "default"} 
            size="sm" 
            className={cn("h-8 text-xs gap-2", activePanel !== "export" && "bg-primary hover:bg-primary/90")}
            onClick={() => setActivePanel(activePanel === "export" ? "settings" : "export")}
          >
            <Code2 size={13} />
            Export Code
          </Button>
        </div>
      </div>

      {/* Preview Area */}
      <div className={cn(
        "flex-1 flex items-center justify-center overflow-auto p-8 transition-colors duration-500",
        previewBg === "dark" ? "bg-[#09090b]" : "bg-[#f4f4f5]",
        previewBg === "dark" ? "bg-grid-white/[0.02]" : "bg-grid-black/[0.02]"
      )}>
        <div 
          className={cn(
            "transition-all duration-500 bg-black shadow-2xl overflow-hidden flex flex-col relative",
            previewDevice === "browser" ? "rounded-none w-full h-full" : "rounded-[32px] border-[8px] border-neutral-800",
            previewDevice === "mobile" && "aspect-[9/16]",
            previewDevice === "tablet" && "aspect-[3/4]"
          )}
          style={{ 
            width: previewDevice === "browser" ? "100%" : deviceWidths[previewDevice],
            maxWidth: "100%",
            maxHeight: "100%"
          }}
        >
          {/* Browser Bar (only for desktop/tablet/mobile browser sim) */}
          <div className="h-8 bg-neutral-800/50 backdrop-blur-md flex items-center px-4 gap-4 shrink-0">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 bg-neutral-900/50 rounded h-5 flex items-center px-3 gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500/40" />
              <span className="text-[9px] text-neutral-400 font-mono truncate">
                {config.videoUrl || "https://videoforge.studio/player"}
              </span>
            </div>
            <Search size={10} className="text-neutral-500" />
          </div>

          <div className="flex-1 relative bg-black group overflow-hidden">
            {/* Player Container */}
            <div className="absolute inset-0 flex items-center justify-center">
              {config.player === "artplayer" ? (
                <ArtPlayerAdapter config={config} />
              ) : config.player === "vidstack" ? (
                <VidstackAdapter config={config} />
              ) : (
                <div className="text-white text-xs opacity-50 flex flex-col items-center gap-3">
                  <Monitor size={48} className="stroke-[1px]" />
                  <span>Select a supported player library</span>
                </div>
              )}
            </div>

            {/* Float Info (only in preview) */}
            <div className="absolute top-4 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded px-2 py-1 text-[9px] text-white flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>LIVE PREVIEW — {config.player.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="h-8 border-t border-border px-4 flex items-center justify-between bg-card text-[10px] text-muted-foreground shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span>Renderer: {config.player}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Info size={10} />
            <span>Format: {config.videoFormat}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            className={cn("flex items-center gap-1.5 hover:text-foreground transition-colors", devMode && "text-primary")}
            onClick={() => setDevMode(!devMode)}
          >
            <Bug size={10} />
            Inspect Logs
          </button>
          <div className="flex items-center gap-1.5">
            <Zap size={10} className="text-yellow-500" />
            <span>Sync Latency: ~16ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
