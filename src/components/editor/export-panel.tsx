"use client";

import { useEditorStore } from "@/store/editor-store";
import { generateArtPlayerCode, generateVidstackCode } from "@/lib/code-generator";
import { 
  Code2, Download, Copy, Check, 
  Terminal, FileJson, Layers, ExternalLink,
  ChevronRight, ArrowRight, Github
} from "lucide-react";
import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";

export function ExportPanel() {
  const { config } = useEditorStore();
  const [copied, setCopied] = useState<string | null>(null);
  
  const codes = config.player === "artplayer" 
    ? generateArtPlayerCode(config) 
    : generateVidstackCode(config);

  useEffect(() => {
    Prism.highlightAll();
  }, [codes, config.player]);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    toast.success(`${type.toUpperCase()} copied to clipboard!`);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadBundle = () => {
    const bundleHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VideoForge Custom Player</title>
    ${codes.html.match(/<link.*?>/g)?.join('\n    ') || ''}
    <style>
        body { margin: 0; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #000; }
        ${codes.css}
    </style>
</head>
<body>
    ${codes.html.replace(/<link.*?>|<script.*?>/g, '').trim()}
    ${codes.html.match(/<script.*?>/g)?.join('\n    ') || ''}
    <script>
        ${codes.js.replace(/import.*?['"];/g, '').replace(/export function.*?\s*{/, '').replace(/}\s*$/, '').trim()}
    </script>
</body>
</html>
    `.trim();

    const blob = new Blob([bundleHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `videoforge-${config.player}-bundle.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Bundle downloaded successfully!");
  };

  return (
    <div className="flex flex-col h-full bg-card border-l border-border overflow-hidden">
      <div className="p-4 border-b border-border bg-muted/30">
        <h2 className="text-sm font-semibold flex items-center gap-2">
          <Code2 size={16} />
          Export & Deployment
        </h2>
        <p className="text-[10px] text-muted-foreground mt-1">
          Copy snippets or download a standalone HTML bundle
        </p>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        <Tabs defaultValue="js" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-4 py-2 border-b border-border/50 bg-muted/10">
            <TabsList className="h-8 w-full p-1 bg-muted/50 border border-border">
              <TabsTrigger value="js" className="flex-1 h-6 text-[10px] gap-1.5 uppercase font-medium">
                <Terminal size={12} /> JavaScript
              </TabsTrigger>
              <TabsTrigger value="css" className="flex-1 h-6 text-[10px] gap-1.5 uppercase font-medium">
                <FileJson size={12} /> CSS
              </TabsTrigger>
              <TabsTrigger value="html" className="flex-1 h-6 text-[10px] gap-1.5 uppercase font-medium">
                <Layers size={12} /> HTML
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-auto bg-[#1e1e1e] relative group">
            <TabsContent value="js" className="m-0 p-4 h-full">
              <pre className="m-0 font-mono text-xs leading-relaxed"><code className="language-javascript">{codes.js}</code></pre>
              <CopyButton onClick={() => copyToClipboard(codes.js, "js")} active={copied === "js"} />
            </TabsContent>
            <TabsContent value="css" className="m-0 p-4 h-full">
              <pre className="m-0 font-mono text-xs leading-relaxed"><code className="language-css">{codes.css}</code></pre>
              <CopyButton onClick={() => copyToClipboard(codes.css, "css")} active={copied === "css"} />
            </TabsContent>
            <TabsContent value="html" className="m-0 p-4 h-full">
              <pre className="m-0 font-mono text-xs leading-relaxed"><code className="language-markup">{codes.html}</code></pre>
              <CopyButton onClick={() => copyToClipboard(codes.html, "html")} active={copied === "html"} />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      <div className="p-4 border-t border-border bg-muted/20 space-y-3">
        <Button 
          className="w-full text-xs gap-2 py-5" 
          onClick={downloadBundle}
        >
          <Download size={14} />
          Download Standalone Bundle (.html)
        </Button>
        <p className="text-[9px] text-muted-foreground text-center leading-normal px-2">
          Includes all custom CSS, JS configuration, and player dependencies via CDN.
        </p>
        
        <div className="pt-2 flex items-center justify-between">
          <a 
            href={config.player === "artplayer" ? "https://artplayer.org" : "https://www.vidstack.io"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[10px] text-primary flex items-center gap-1 hover:underline"
          >
            {config.player} Documentation <ExternalLink size={10} />
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[10px] text-muted-foreground flex items-center gap-1 hover:text-foreground"
          >
            <Github size={10} /> GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

function CopyButton({ onClick, active }: { onClick: () => void; active: boolean }) {
  return (
    <Button 
      variant="secondary" 
      size="icon" 
      className="absolute top-4 right-4 h-8 w-8 bg-black/50 border border-white/10 hover:bg-black/80 backdrop-blur-md"
      onClick={onClick}
    >
      {active ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-white/70" />}
    </Button>
  );
}
