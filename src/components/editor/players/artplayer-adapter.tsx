"use client";

import { useEffect, useRef, useState } from "react";
import Artplayer from "artplayer";
import { EditorConfig } from "@/store/editor-store";
import Hls from "hls.js";

interface ArtPlayerAdapterProps {
  config: EditorConfig;
}

export function ArtPlayerAdapter({ config }: ArtPlayerAdapterProps) {
  const artRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Artplayer | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Main initialization
  useEffect(() => {
    if (!artRef.current) return;

    let isDestroyed = false;
    
    const initPlayer = () => {
      if (isDestroyed) return;
      
      try {
        if (playerRef.current) {
          playerRef.current.destroy();
          playerRef.current = null;
        }

        const safeJsonParse = (str: string, fallback: any) => {
          try {
            return JSON.parse(str || "{}");
          } catch (e) {
            console.error("JSON parse error:", e, "Input:", str);
            return fallback;
          }
        };

        const artOptions: any = {
          container: artRef.current!,
          url: config.videoUrl,
          autoplay: config.features.autoplay,
          muted: config.features.mutedStart,
          loop: config.features.loop,
          setting: config.overlay.showSettingsMenu,
          pip: config.overlay.showPipButton,
          screenshot: config.overlay.showScreenshotButton,
          playbackRate: config.overlay.showSpeedMenu,
          aspectRatio: true, // Enable the UI, value set on instance
          fullscreen: true,
          miniProgressBar: config.overlay.showProgressOnHover,
          autoSize: true,
          autoMini: config.features.miniPlayer,
          lock: true,
          fastForward: true,
          autoPlayback: config.features.rememberPosition,
          theme: config.theme.primaryAccent,
          volume: 0.7,
          isLive: config.features.liveStreamMode,
          quality: (config.qualityLevels || []).length > 0 ? config.qualityLevels.map(q => ({
            default: config.defaultQuality === q.id,
            html: q.label,
            url: q.url || config.videoUrl,
          })) : [],
          subtitle: {
            url: config.subtitleTracks.find(t => t.id === config.defaultSubtitle)?.url || "",
            type: "vtt",
            style: {
              color: config.theme.textColor,
              fontSize: `${config.typography.fontSize}px`,
            },
          },
          icons: {
            ...config.icons.customSvgs
          },
          layers: config.layers.map(l => ({
            id: l.id,
            html: l.type === 'html' ? l.content : (l.type === 'text' ? `<span>${l.content}</span>` : `<img src="${l.content}" />`),
            style: {
              position: 'absolute',
              ...safeJsonParse(l.style, {}),
              ...(l.position === 'top-left' ? { top: '20px', left: '20px' } : {}),
              ...(l.position === 'top-right' ? { top: '20px', right: '20px' } : {}),
              ...(l.position === 'bottom-left' ? { bottom: '20px', left: '20px' } : {}),
              ...(l.position === 'bottom-right' ? { bottom: '20px', right: '20px' } : {}),
              ...(l.position === 'center' ? { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' } : {}),
              ...(l.position === 'custom' ? { top: l.top || '0px', left: l.left || '0px' } : {}),
              display: l.visible ? 'block' : 'none',
            },
          })),
          contextmenu: config.contextMenuItems.map(item => ({
            html: item.html,
            click: function() {
              if (item.clickCode) {
                try {
                  const fn = new Function("art", item.clickCode);
                  fn(this);
                } catch(e) {
                  console.error("Context menu click error:", e);
                }
              }
            }
          })),
          controls: (config.customControls || []).map(c => ({
            id: c.id,
            name: c.name,
            position: c.position || "right",
            index: c.index || 0,
            html: c.html,
            tooltip: c.tooltip,
            style: safeJsonParse(c.style, {}),
            click: function() {
              if (c.clickCode) {
                try {
                  const fn = new Function("art", c.clickCode);
                  fn(this);
                } catch(e) {
                  console.error("Custom control click error:", e);
                }
              }
            }
          })),
          customType: {
            m3u8: function (video: HTMLVideoElement, url: string) {
              if (Hls.isSupported()) {
                const hls = new Hls();
                hls.loadSource(url);
                hls.attachMedia(video);
              } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
                video.src = url;
              }
            },
          },
          ...safeJsonParse(config.advancedJson, {})
        };

        const art = new Artplayer(artOptions);
        
        // Fix aspect ratio type error by setting on instance
        const ratio = config.layout.aspectRatio !== "custom" 
          ? config.layout.aspectRatio 
          : `${config.layout.customAspectW}:${config.layout.customAspectH}`;
        art.aspectRatio = ratio;

        // Apply toast if enabled
        if (config.toast.enabled && config.toast.sampleMessage) {
          art.notice.show = config.toast.sampleMessage;
          art.notice.time = config.toast.timeout;
        }

        playerRef.current = art;
        setError(null);
      } catch (err: unknown) {
        console.error("Artplayer initialization error details:", err);
        const errorMessage = err instanceof Error ? err.message : String(err);
        setError(errorMessage || "Initialization failed");
      }
    };

    initPlayer();

    return () => {
      isDestroyed = true;
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [
    config.videoUrl, 
    config.player, 
    config.qualityLevels, 
    config.customControls, 
    config.advancedJson,
    config.icons.customSvgs,
    config.subtitleTracks,
    config.defaultSubtitle,
    config.overlay.showSettingsMenu,
    config.overlay.showPipButton,
    config.overlay.showScreenshotButton,
    config.overlay.showSpeedMenu,
    config.layout.aspectRatio,
    config.layout.customAspectW,
    config.layout.customAspectH,
    config.features.miniPlayer,
    config.features.rememberPosition,
    config.features.liveStreamMode,
    config.defaultQuality
  ]);

  // Handle minor updates instantly without re-init
  useEffect(() => {
    const art = playerRef.current;
    if (!art) return;

    if (art.theme !== config.theme.primaryAccent) {
      art.theme = config.theme.primaryAccent;
    }
    
    const ratio = config.layout.aspectRatio !== "custom" 
      ? config.layout.aspectRatio 
      : `${config.layout.customAspectW}:${config.layout.customAspectH}`;
    if (art.aspectRatio !== ratio) {
      art.aspectRatio = ratio;
    }

    if (art.video) {
      art.video.loop = config.features.loop;
      art.video.autoplay = config.features.autoplay;
      art.video.muted = config.features.mutedStart;
    }
  }, [
    config.theme.primaryAccent, 
    config.layout.aspectRatio, 
    config.layout.customAspectW, 
    config.layout.customAspectH,
    config.features.loop,
    config.features.autoplay,
    config.features.mutedStart
  ]);

  return (
    <div className="w-full h-full relative group flex items-center justify-center bg-black overflow-hidden">
      {error ? (
        <div className="text-white text-xs bg-red-500/20 border border-red-500/50 p-4 rounded-md flex flex-col items-center gap-2">
          <p className="font-bold">Initialization Error</p>
          <p className="opacity-70">{error}</p>
          <button onClick={() => window.location.reload()} className="underline mt-2">Reload Page</button>
        </div>
      ) : (
        <div 
          ref={artRef} 
          className="artplayer-app shadow-2xl transition-all duration-300" 
          style={{
            width: config.layout.width,
            height: config.layout.height === "auto" ? "100%" : config.layout.height,
            maxWidth: "100%",
            maxHeight: "100%",
          }}
        />
      )}
      
      <style dangerouslySetInnerHTML={{ __html: `
        @font-face {
          font-family: 'CustomPlayerFont';
          src: url('${config.typography.customFontUrl}');
          font-display: swap;
        }
        
        .artplayer-app {
          position: relative !important;
          font-family: ${config.typography.customFontUrl ? "'CustomPlayerFont', " : ""}${config.typography.fontFamily} !important;
        }
        
          .art-video-container {
            background-color: #000 !important;
          }
          
          .art-video-container video {
            filter: brightness(${config.effects.brightness}%) 
                    contrast(${config.effects.contrast}%) 
                    saturate(${config.effects.saturate}%) 
                    grayscale(${config.effects.grayscale}%) 
                    invert(${config.effects.invert}%) 
                    sepia(${config.effects.sepia}%) 
                    hue-rotate(${config.effects.hueRotate}deg) 
                    blur(${config.effects.blur}px) !important;
          }
          
          .art-notice {
            background-color: ${config.toast.bgColor} !important;
            color: ${config.toast.textColor} !important;
            border-radius: ${config.toast.borderRadius}px !important;
            padding: ${config.toast.padding}px !important;
            border: ${config.toast.borderWidth}px solid ${config.toast.borderColor} !important;
            box-shadow: ${config.toast.shadow ? '0 4px 12px rgba(0,0,0,0.5)' : 'none'} !important;
            ${config.toast.position === 'top-left' ? 'top: 20px !important; left: 20px !important; bottom: auto !important; right: auto !important;' : ''}
            ${config.toast.position === 'top-right' ? 'top: 20px !important; right: 20px !important; bottom: auto !important; left: auto !important;' : ''}
            ${config.toast.position === 'top-center' ? 'top: 20px !important; left: 50% !important; transform: translateX(-50%) !important; bottom: auto !important; right: auto !important;' : ''}
            ${config.toast.position === 'bottom-left' ? 'bottom: 20px !important; left: 20px !important; top: auto !important; right: auto !important;' : ''}
            ${config.toast.position === 'bottom-right' ? 'bottom: 20px !important; right: 20px !important; top: auto !important; left: auto !important;' : ''}
            ${config.toast.position === 'center' ? 'top: 50% !important; left: 50% !important; transform: translate(-50%, -50%) !important; bottom: auto !important; right: auto !important;' : ''}
          }
          
          .art-controls {
          background-color: ${config.theme.controlsBg} !important;
          height: ${config.layout.controlBarHeight}px !important;
          ${config.glass.enabled ? `
            backdrop-filter: blur(${config.glass.blurAmount}px) !important;
            -webkit-backdrop-filter: blur(${config.glass.blurAmount}px) !important;
            background-color: ${config.theme.controlsBg.replace(/rgba\(([\d, ]+),[\d.]+\)$/, "rgba($1," + (config.glass.bgOpacity / 100) + ")")} !important;
          ` : ''}
        }
        
        .art-progress-played {
          background-color: ${config.theme.progressBar} !important;
        }
        
        .art-progress-loaded {
          background-color: ${config.theme.bufferedBar} !important;
        }
        
        .art-control, .art-time, .art-settings {
          color: ${config.theme.textColor} !important;
          font-family: inherit !important;
        }
        
        .art-control:hover {
          background-color: ${config.theme.hoverColor} !important;
        }
        
        .art-subtitle {
          font-size: ${config.typography.fontSize * 1.5}px !important;
          color: ${config.theme.textColor} !important;
          font-family: inherit !important;
        }
      ` }} />
    </div>
  );
}
