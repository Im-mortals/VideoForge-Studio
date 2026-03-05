"use client";

import { useEditorStore, DEFAULT_CONFIG, CustomControl } from "@/store/editor-store";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HexColorPicker } from "react-colorful";
import { 
  Palette, Layout, Type, Grid3x3, Settings2, Box, 
  MessageSquare, Sparkles, Play, Video, Code2, 
  FileJson, Plus, Trash2, Wand2, MousePointer2,
  BookOpen, Star, Zap, Image as ImageIcon,
  CheckCircle2, AlertCircle
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ControlsSidebar() {
  const { 
    config, 
    updateTheme, 
    updateLayout, 
    updateTypography, 
    updateIcons, 
    updateFeatures, 
    updateOverlay,
    updateGlass,
    updateEffects,
    updateAds,
    updateToast,
    updateConfig,
    addCustomControl,
    removeCustomControl,
    updateCustomControl,
    addLayer,
    removeLayer,
    updateLayer,
    addContextMenuItem,
    removeContextMenuItem,
    updateContextMenuItem,
    loadPreset
  } = useEditorStore();

  const [activeTab, setActiveTab] = useState<string>("basic");

  const PRESET_FONTS = [
    { name: "Roboto", url: "https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Mu4mxK.woff2" },
    { name: "Montserrat", url: "https://fonts.gstatic.com/s/montserrat/v25/JTUHjIg1_i6t8kCHKm4MV96faGhW6pgh.woff2" },
    { name: "Inter", url: "https://fonts.gstatic.com/s/inter/v12/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7W0Q5nw.woff2" },
    { name: "Bebas Neue", url: "https://fonts.gstatic.com/s/bebasneue/v14/JTUSjIg1_i6t8kCHKm4MV96faGhW6pgh.woff2" },
  ];

  const PRESET_ICONS = {
    modern: {
      play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
      pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
      volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
      fullscreen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>'
    },
    minimal: {
      play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>',
      pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
      volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/></svg>',
      fullscreen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>'
    }
  };

  const applyPreset = (type: "cyberpunk" | "minimal" | "glass") => {
    if (type === "cyberpunk") {
      loadPreset({
        theme: {
          primaryAccent: "#00ffcc",
          controlsBg: "rgba(20, 0, 40, 0.85)",
          progressBar: "#ff00ff",
          bufferedBar: "rgba(0, 255, 204, 0.2)",
          textColor: "#00ffcc",
          hoverColor: "rgba(255, 0, 255, 0.2)",
          activeColor: "#00ffcc",
        },
        glass: { enabled: true, blurAmount: 15, bgOpacity: 80, borderRadius: 0, shadowIntensity: 20 },
        typography: { ...config.typography, fontSize: 15, fontWeight: "800", letterSpacing: 1 },
        layout: { ...config.layout, controlBarHeight: 50 },
        effects: { ...config.effects, saturate: 200, contrast: 120 }
      });
    } else if (type === "minimal") {
        loadPreset({
          theme: {
            primaryAccent: "#ffffff",
            controlsBg: "rgba(0,0,0,0.3)",
            progressBar: "#ffffff",
            bufferedBar: "rgba(255,255,255,0.1)",
            textColor: "#ffffff",
            hoverColor: "rgba(255,255,255,0.05)",
            activeColor: "#ffffff",
          },
          glass: { enabled: true, blurAmount: 25, bgOpacity: 20, borderRadius: 4, shadowIntensity: 0 },
          overlay: { ...config.overlay, showSettingsMenu: false, showPlayButton: false },
          typography: { ...config.typography, fontSize: 12, fontWeight: "300" }
        });
    } else if (type === "glass") {
      loadPreset({
        theme: {
          primaryAccent: "rgba(255,255,255,0.8)",
          controlsBg: "rgba(255,255,255,0.1)",
          progressBar: "rgba(255,255,255,0.9)",
          bufferedBar: "rgba(255,255,255,0.2)",
          textColor: "#ffffff",
          hoverColor: "rgba(255,255,255,0.15)",
          activeColor: "#ffffff",
        },
        glass: { enabled: true, blurAmount: 30, bgOpacity: 10, borderRadius: 12, shadowIntensity: 5 }
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-card border-r border-border overflow-hidden">
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold flex items-center gap-2 text-foreground">
            <Settings2 size={16} className="text-primary" />
            Player Configuration
          </h2>
          <div className="flex bg-muted rounded p-0.5 border border-border">
            <button 
              onClick={() => setActiveTab("basic")}
              className={cn("px-2.5 py-1 text-[10px] rounded transition-all", activeTab === "basic" ? "bg-background text-foreground shadow-sm font-bold" : "text-muted-foreground hover:text-foreground")}
            >
              Basic
            </button>
            <button 
              onClick={() => setActiveTab("pro")}
              className={cn("px-2.5 py-1 text-[10px] rounded transition-all flex items-center gap-1", activeTab === "pro" ? "bg-background text-foreground shadow-sm font-bold" : "text-muted-foreground hover:text-foreground")}
            >
                <Zap size={10} className={activeTab === "pro" ? "text-yellow-500 fill-yellow-500" : ""} />
              Pro
            </button>
          </div>
        </div>
        <p className="text-[10px] text-muted-foreground">
          Customize {config.player} {activeTab === "pro" ? "functions & scripts" : "visuals and features"}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {activeTab === "basic" ? (
          <Accordion type="multiple" className="w-full" defaultValue={["general", "theme"]}>
            <AccordionItem value="general" className="px-4 border-b border-border/50">
              <AccordionTrigger className="hover:no-underline py-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                  <Video size={14} className="text-primary" />
                  Media Source
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 space-y-4">
                <div className="space-y-2">
                  <Label className="text-[11px]">Video URL</Label>
                  <Input 
                    value={config.videoUrl} 
                    onChange={(e) => updateConfig({ videoUrl: e.target.value, useDemoVideo: false })}
                    className="h-8 text-[11px] font-mono bg-muted/50"
                    placeholder="https://..."
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-[11px]">Use Demo Stream</Label>
                  <Switch 
                    checked={config.useDemoVideo} 
                    onCheckedChange={(v) => updateConfig({ useDemoVideo: v })}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="theme" className="px-4 border-b border-border/50">
              <AccordionTrigger className="hover:no-underline py-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                  <Palette size={14} className="text-primary" />
                  Branding & Glass
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-[10px]">Primary Accent</Label>
                    <ColorPicker 
                      color={config.theme.primaryAccent} 
                      onChange={(c) => updateTheme({ primaryAccent: c })} 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[10px]">Controls BG</Label>
                    <ColorPicker 
                      color={config.theme.controlsBg} 
                      onChange={(c) => updateTheme({ controlsBg: c })} 
                    />
                  </div>
                </div>
                
                <div className="pt-2 border-t border-border/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-[11px]">Glassmorphism</Label>
                    <Switch checked={config.glass.enabled} onCheckedChange={(v) => updateGlass({ enabled: v })} />
                  </div>
                  {config.glass.enabled && (
                    <div className="space-y-3 pt-1">
                      <div className="space-y-1.5">
                        <div className="flex justify-between">
                          <Label className="text-[10px]">Blur Intensity</Label>
                          <span className="text-[9px]">{config.glass.blurAmount}px</span>
                        </div>
                        <Slider value={[config.glass.blurAmount]} min={0} max={40} onValueChange={([v]) => updateGlass({ blurAmount: v })} />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between">
                          <Label className="text-[10px]">Opacity</Label>
                          <span className="text-[9px]">{config.glass.bgOpacity}%</span>
                        </div>
                        <Slider value={[config.glass.bgOpacity]} min={0} max={100} onValueChange={([v]) => updateGlass({ bgOpacity: v })} />
                      </div>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="effects" className="px-4 border-b border-border/50">
              <AccordionTrigger className="hover:no-underline py-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                  <Wand2 size={14} className="text-primary" />
                  Visual Effects
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 space-y-4">
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  <EffectSlider label="Brightness" value={config.effects.brightness} min={0} max={200} onChange={(v) => updateEffects({ brightness: v })} />
                  <EffectSlider label="Contrast" value={config.effects.contrast} min={0} max={200} onChange={(v) => updateEffects({ contrast: v })} />
                  <EffectSlider label="Saturate" value={config.effects.saturate} min={0} max={300} onChange={(v) => updateEffects({ saturate: v })} />
                  <EffectSlider label="Grayscale" value={config.effects.grayscale} min={0} max={100} onChange={(v) => updateEffects({ grayscale: v })} />
                  <EffectSlider label="Sepia" value={config.effects.sepia} min={0} max={100} onChange={(v) => updateEffects({ sepia: v })} />
                  <EffectSlider label="Invert" value={config.effects.invert} min={0} max={100} onChange={(v) => updateEffects({ invert: v })} />
                  <EffectSlider label="Hue Rotate" value={config.effects.hueRotate} min={0} max={360} onChange={(v) => updateEffects({ hueRotate: v })} />
                  <EffectSlider label="Blur" value={config.effects.blur} min={0} max={20} onChange={(v) => updateEffects({ blur: v })} />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="toast" className="px-4 border-b border-border/50">
              <AccordionTrigger className="hover:no-underline py-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                  <MessageSquare size={14} className="text-primary" />
                  Toast Notifications
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-[11px]">Enable Notices</Label>
                  <Switch checked={config.toast.enabled} onCheckedChange={(v) => updateToast({ enabled: v })} />
                </div>
                {config.toast.enabled && (
                  <div className="space-y-3 pt-1">
                    <div className="space-y-1.5">
                      <Label className="text-[10px]">Position</Label>
                      <Select value={config.toast.position} onValueChange={(v) => updateToast({ position: v as any })}>
                        <SelectTrigger className="h-8 text-[10px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="top-left">Top Left</SelectItem>
                          <SelectItem value="top-right">Top Right</SelectItem>
                          <SelectItem value="top-center">Top Center</SelectItem>
                          <SelectItem value="bottom-left">Bottom Left</SelectItem>
                          <SelectItem value="bottom-right">Bottom Right</SelectItem>
                          <SelectItem value="center">Center</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                       <div className="space-y-1">
                          <Label className="text-[9px]">BG Color</Label>
                          <ColorPicker color={config.toast.bgColor} onChange={(c) => updateToast({ bgColor: c })} />
                       </div>
                       <div className="space-y-1">
                          <Label className="text-[9px]">Text Color</Label>
                          <ColorPicker color={config.toast.textColor} onChange={(c) => updateToast({ textColor: c })} />
                       </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[10px]">Sample Message</Label>
                      <Input value={config.toast.sampleMessage} onChange={(e) => updateToast({ sampleMessage: e.target.value })} className="h-8 text-[10px]" />
                    </div>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ads" className="px-4 border-b border-border/50">
              <AccordionTrigger className="hover:no-underline py-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                  <Zap size={14} className="text-primary" />
                  VAST Ads
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-[11px]">Enable Ads</Label>
                  <Switch checked={config.ads.enabled} onCheckedChange={(v) => updateAds({ enabled: v })} />
                </div>
                {config.ads.enabled && (
                  <div className="space-y-3 pt-1">
                    <div className="space-y-1.5">
                      <Label className="text-[10px]">VAST Tag URL</Label>
                      <Input 
                        value={config.ads.vastUrl} 
                        onChange={(e) => updateAds({ vastUrl: e.target.value })} 
                        className="h-8 text-[10px] font-mono"
                        placeholder="https://..."
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <Label className="text-[10px]">Skip Offset</Label>
                        <span className="text-[9px]">{config.ads.skipOffset}s</span>
                      </div>
                      <Slider value={[config.ads.skipOffset]} min={0} max={30} onValueChange={([v]) => updateAds({ skipOffset: v })} />
                    </div>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ) : (
          <div className="p-4 space-y-6">
             {/* Assets Section */}
             <section className="space-y-4">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-primary">
                  <ImageIcon size={14} />
                  Custom Assets Pack
                </div>
                
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label className="text-[11px] flex items-center gap-2">
                      <Type size={12} />
                      Custom Font Pack
                    </Label>
                    <Input 
                      value={config.typography.customFontUrl} 
                      onChange={(e) => updateTypography({ customFontUrl: e.target.value })}
                      className="h-8 text-[11px] font-mono bg-muted/30"
                      placeholder="URL to .woff2 or .ttf"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {PRESET_FONTS.map(f => (
                        <button 
                          key={f.name}
                          onClick={() => updateTypography({ customFontUrl: f.url })}
                          className={cn(
                            "text-[9px] px-2 py-1 border rounded transition-all",
                            config.typography.customFontUrl === f.url 
                              ? "bg-primary/20 border-primary/50 text-primary font-bold" 
                              : "bg-muted/50 border-border hover:border-primary/30"
                          )}
                        >
                          {f.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <Label className="text-[11px] flex items-center gap-2">
                      <Grid3x3 size={12} />
                      Custom Icon Pack (SVG)
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      {['play', 'pause', 'volume', 'fullscreen'].map(key => (
                        <div key={key} className="space-y-1">
                          <Label className="text-[9px] capitalize text-muted-foreground">{key} Icon</Label>
                          <textarea 
                            value={(config.icons.customSvgs as any)[key] || ""}
                            onChange={(e) => updateIcons({ customSvgs: { ...config.icons.customSvgs, [key]: e.target.value } })}
                            className="w-full h-12 bg-muted/50 border border-border rounded p-1.5 text-[8px] font-mono leading-tight focus:ring-1 focus:ring-primary outline-none"
                            placeholder="<svg>..."
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="h-7 text-[9px] flex-1 font-bold" onClick={() => updateIcons({ customSvgs: PRESET_ICONS.modern })}>
                        Load Modern Pack
                      </Button>
                      <Button variant="outline" size="sm" className="h-7 text-[9px] flex-1 font-bold" onClick={() => updateIcons({ customSvgs: PRESET_ICONS.minimal })}>
                        Load Minimal Pack
                      </Button>
                    </div>
                  </div>
                </div>
             </section>

             {/* Layers Section */}
             <section className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                    <Box size={13} />
                    Custom Layers
                  </h3>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 rounded-full bg-primary/10 text-primary hover:bg-primary/20" 
                    onClick={() => addLayer({
                      id: Math.random().toString(36).substr(2, 9),
                      type: "text",
                      content: "NEW LAYER",
                      style: "{}",
                      position: "top-right",
                      visible: true
                    })}
                  >
                    <Plus size={14} />
                  </Button>
                </div>
                <div className="space-y-3">
                   {config.layers.map(layer => (
                     <div key={layer.id} className="border border-border rounded-lg bg-muted/20 p-3 space-y-2">
                        <div className="flex items-center justify-between">
                           <Select value={layer.type} onValueChange={(v) => updateLayer(layer.id, { type: v as any })}>
                             <SelectTrigger className="h-7 text-[9px] w-20">
                               <SelectValue />
                             </SelectTrigger>
                             <SelectContent>
                               <SelectItem value="text">Text</SelectItem>
                               <SelectItem value="image">Image</SelectItem>
                               <SelectItem value="html">HTML</SelectItem>
                             </SelectContent>
                           </Select>
                           <Button variant="ghost" size="icon" className="h-5 w-5 text-destructive" onClick={() => removeLayer(layer.id)}>
                              <Trash2 size={10} />
                           </Button>
                        </div>
                        <Input 
                          value={layer.content} 
                          onChange={(e) => updateLayer(layer.id, { content: e.target.value })} 
                          className="h-7 text-[10px]" 
                          placeholder="Content / URL"
                        />
                        <div className="flex gap-2">
                           <Select value={layer.position} onValueChange={(v) => updateLayer(layer.id, { position: v as any })}>
                             <SelectTrigger className="h-7 text-[9px] flex-1">
                               <SelectValue />
                             </SelectTrigger>
                             <SelectContent>
                               <SelectItem value="top-left">Top Left</SelectItem>
                               <SelectItem value="top-right">Top Right</SelectItem>
                               <SelectItem value="bottom-left">Bottom Left</SelectItem>
                               <SelectItem value="bottom-right">Bottom Right</SelectItem>
                               <SelectItem value="center">Center</SelectItem>
                               <SelectItem value="custom">Custom</SelectItem>
                             </SelectContent>
                           </Select>
                           <Switch checked={layer.visible} onCheckedChange={(v) => updateLayer(layer.id, { visible: v })} className="scale-75" />
                        </div>
                     </div>
                   ))}
                </div>
             </section>

             {/* Functions Section */}
             <section className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                    <MousePointer2 size={13} />
                    Real-time Buttons
                  </h3>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 rounded-full bg-primary/10 text-primary hover:bg-primary/20" 
                    onClick={() => addCustomControl({
                      id: Math.random().toString(36).substr(2, 9),
                      name: "Action",
                      position: "right",
                      index: 0,
                      html: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
                      tooltip: "Pro Action",
                      style: "{}",
                      clickCode: "art.notice.show = 'Action!';"
                    })}
                  >
                    <Plus size={14} />
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {config.customControls.map((control) => (
                    <div key={control.id} className="border border-border rounded-lg bg-muted/20 overflow-hidden shadow-sm">
                      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-muted/40">
                        <span className="text-[10px] font-bold uppercase tracking-tight">{control.name}</span>
                        <Button variant="ghost" size="icon" className="h-5 w-5 text-destructive" onClick={() => removeCustomControl(control.id)}>
                          <Trash2 size={10} />
                        </Button>
                      </div>
                      <div className="p-3 space-y-2">
                        <Input value={control.html} onChange={(e) => updateCustomControl(control.id, { html: e.target.value })} className="h-7 text-[10px] font-mono" />
                        <textarea value={control.clickCode} onChange={(e) => updateCustomControl(control.id, { clickCode: e.target.value })} className="w-full h-12 bg-black/40 border border-border rounded p-2 text-[10px] font-mono text-green-400" />
                      </div>
                    </div>
                  ))}
                </div>
             </section>

             {/* Advanced Section */}
             <section className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                    <FileJson size={13} />
                    Config Override
                  </h3>
                </div>
                <textarea 
                  value={config.advancedJson}
                  onChange={(e) => updateConfig({ advancedJson: e.target.value })}
                  className="w-full h-24 bg-black/40 border border-border rounded-lg p-3 text-[10px] font-mono text-blue-300 focus:ring-1 focus:ring-primary outline-none"
                  placeholder='{ "preload": "auto" }'
                />
             </section>

             <section className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-primary">
                  <Star size={13} />
                  Style Presets
                </div>
                <div className="grid grid-cols-3 gap-2">
                   <Button variant="outline" size="sm" className="h-8 text-[9px] font-bold" onClick={() => applyPreset("cyberpunk")}>CYBER</Button>
                   <Button variant="outline" size="sm" className="h-8 text-[9px] font-bold" onClick={() => applyPreset("minimal")}>MINIMAL</Button>
                   <Button variant="outline" size="sm" className="h-8 text-[9px] font-bold" onClick={() => applyPreset("glass")}>GLASS</Button>
                </div>
             </section>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border bg-muted/20">
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full text-[11px] font-bold h-10 border-border hover:bg-destructive/10"
          onClick={() => updateConfig(DEFAULT_CONFIG)}
        >
          Reset Workspace
        </Button>
      </div>
    </div>
  );
}

function EffectSlider({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between">
        <Label className="text-[10px] text-muted-foreground">{label}</Label>
        <span className="text-[9px] font-mono">{value}</span>
      </div>
      <Slider value={[value]} min={min} max={max} step={1} onValueChange={([v]) => onChange(v)} />
    </div>
  );
}

function ColorPicker({ color, onChange }: { color: string; onChange: (c: string) => void }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-2 w-full p-2 border border-border rounded-lg bg-muted/30 hover:border-primary/50 transition-all">
          <div className="w-5 h-5 rounded shadow-inner border border-white/10" style={{ backgroundColor: color }} />
          <span className="text-[10px] font-mono truncate uppercase font-medium">{color}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-4 bg-card border-border shadow-2xl rounded-xl">
        <HexColorPicker color={color} onChange={onChange} />
        <div className="mt-4 flex gap-2">
          <Input value={color} onChange={(e) => onChange(e.target.value)} className="h-8 text-[11px] font-mono uppercase bg-muted/50" />
        </div>
      </PopoverContent>
    </Popover>
  );
}

function FeatureSwitch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-1.5 px-1 hover:bg-muted/30 rounded transition-colors">
      <Label className="text-[11px] font-medium text-muted-foreground">{label}</Label>
      <Switch checked={checked} onCheckedChange={onChange} className="scale-75 origin-right" />
    </div>
  );
}
