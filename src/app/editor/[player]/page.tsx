"use client";

import { useEditorStore, PlayerName } from "@/store/editor-store";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { ControlsSidebar } from "@/components/editor/controls-sidebar";
import { Preview } from "@/components/editor/preview";
import { ExportPanel } from "@/components/editor/export-panel";
import { ChevronLeft, BookOpen, Film, Monitor, Github as GithubIcon } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/components/theme-provider";

export default function EditorPage() {
  const { player } = useParams();
  const { config, setPlayer, activePanel, updateConfig } = useEditorStore();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (player && (player === "artplayer" || player === "vidstack")) {
      if (config.player !== player) {
        setPlayer(player as PlayerName);
      }
    } else if (player) {
      router.push("/");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const state = params.get("state");
    if (state) {
      try {
        const decoded = JSON.parse(atob(state));
        updateConfig(decoded);
      } catch (e) {
        console.error("Failed to decode state from URL", e);
      }
    }
  }, [player, setPlayer, router, updateConfig, config.player]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="h-12 border-b border-border bg-background flex items-center justify-between px-4 z-50 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/" className="vf-btn vf-btn-ghost h-8 w-8 p-0" title="Back to Players">
            <ChevronLeft size={16} />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <Film size={12} className="text-white" />
            </div>
            <span className="font-semibold text-xs tracking-tight">VideoForge Studio</span>
            <span className="text-[10px] text-muted-foreground border border-border px-1.5 py-0.5 rounded uppercase font-mono">
              {config.player} Editor
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-1">
          <Link href="/docs" className="vf-btn vf-btn-ghost text-[10px] uppercase font-medium tracking-wide gap-1.5 h-8">
            <BookOpen size={13} />
            Documentation
          </Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="vf-btn vf-btn-ghost text-[10px] uppercase font-medium tracking-wide gap-1.5 h-8">
            <GithubIcon size={13} />
            GitHub
          </a>
          <div className="h-4 w-[1px] bg-border mx-2" />
          <button onClick={toggleTheme} className="vf-btn vf-btn-ghost h-8 w-8">
            {theme === "dark" ? <Monitor size={14} className="text-yellow-500" /> : <Monitor size={14} className="text-blue-500" />}
          </button>
        </nav>
      </header>

      <main className="flex-1 overflow-hidden relative">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={20} minSize={15} maxSize={30} className="relative z-10">
            <ControlsSidebar />
          </Panel>
          <PanelResizeHandle className="w-1.5 bg-border hover:bg-primary/40 transition-colors duration-150 relative cursor-col-resize group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-8 bg-muted group-hover:bg-primary transition-colors" />
          </PanelResizeHandle>
          <Panel defaultSize={60} minSize={40}>
            <Preview />
          </Panel>
          {activePanel === "export" && (
            <>
              <PanelResizeHandle className="w-1.5 bg-border hover:bg-primary/40 transition-colors duration-150 relative cursor-col-resize group">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-8 bg-muted group-hover:bg-primary transition-colors" />
              </PanelResizeHandle>
              <Panel defaultSize={20} minSize={15} maxSize={30}>
                <ExportPanel />
              </Panel>
            </>
          )}
        </PanelGroup>
      </main>
    </div>
  );
}
