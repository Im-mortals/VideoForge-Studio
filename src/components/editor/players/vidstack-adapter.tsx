"use client";

import { useRef } from "react";
import { 
  MediaPlayer, 
  MediaProvider, 
  Track, 
  type MediaPlayerInstance,
  Controls
} from "@vidstack/react";
import { 
  DefaultVideoLayout, 
  defaultLayoutIcons 
} from "@vidstack/react/player/layouts/default";

import "@vidstack/react/player/styles/default/theme.css";
import "@vidstack/react/player/styles/default/layouts/video.css";

import { EditorConfig } from "@/store/editor-store";
import { cn } from "@/lib/utils";

interface VidstackAdapterProps {
  config: EditorConfig;
}

export function VidstackAdapter({ config }: VidstackAdapterProps) {
  const playerRef = useRef<MediaPlayerInstance>(null);

  // Apply custom configuration and styles
  const styles = {
    "--video-brand": config.theme.primaryAccent,
    "--video-focus-ring": `${config.theme.primaryAccent}40`,
    "--video-slider-value-fill": config.theme.progressBar,
    "--video-slider-value-bg": config.theme.bufferedBar,
    "--video-tooltip-bg": config.theme.controlsBg,
    "--video-tooltip-color": config.theme.textColor,
    "--video-controls-bg": config.theme.controlsBg,
    "--video-text-color": config.theme.textColor,
    "--video-font-family": config.typography.customFontUrl ? 'CustomPlayerFont' : config.typography.fontFamily,
  } as React.CSSProperties;

  return (
    <div className="w-full h-full relative group bg-black overflow-hidden flex items-center justify-center">
      <MediaPlayer
        ref={playerRef}
        src={config.videoUrl}
        className={cn(
          "w-full h-full shadow-2xl transition-all duration-300",
          config.glass.enabled && "media-glass-enabled"
        )}
          style={{
            width: config.layout.width,
            height: config.layout.height === "auto" ? "100%" : config.layout.height,
            aspectRatio: config.layout.aspectRatio !== "custom" ? config.layout.aspectRatio.replace(":", "/") : `${config.layout.customAspectW}/${config.layout.customAspectH}`,
            filter: `brightness(${config.effects.brightness}%) 
                     contrast(${config.effects.contrast}%) 
                     saturate(${config.effects.saturate}%) 
                     grayscale(${config.effects.grayscale}%) 
                     invert(${config.effects.invert}%) 
                     sepia(${config.effects.sepia}%) 
                     hue-rotate(${config.effects.hueRotate}deg) 
                     blur(${config.effects.blur}px)`,
            ...styles,
          }}
        autoplay={config.features.autoplay}
        muted={config.features.mutedStart}
        loop={config.features.loop}
        crossOrigin="anonymous"
        playsInline
      >
        <MediaProvider>
          {config.subtitleTracks.map((track) => (
            <Track
              key={track.id}
              src={track.url}
              label={track.label}
              lang={track.lang}
              kind={track.kind}
              default={track.id === config.defaultSubtitle}
            />
          ))}
        </MediaProvider>

          <DefaultVideoLayout 
            icons={defaultLayoutIcons} 
            thumbnails={config.features.thumbnailPreviews ? "https://files.vidstack.io/sprite-fight/thumbnails.vtt" : undefined}
            style={{
              "--video-controls-bg": config.theme.controlsBg,
              "--video-control-height": `${config.layout.controlBarHeight}px`,
            }}
          />

          {/* Custom Layers for Vidstack */}
          <div className="absolute inset-0 pointer-events-none z-20">
             {config.layers.map(l => (
               <div
                 key={l.id}
                 className={cn(
                   "absolute pointer-events-auto transition-opacity duration-300",
                   !l.visible && "opacity-0"
                 )}
                 style={{
                   ...(l.position === 'top-left' ? { top: '20px', left: '20px' } : {}),
                   ...(l.position === 'top-right' ? { top: '20px', right: '20px' } : {}),
                   ...(l.position === 'bottom-left' ? { bottom: '20px', left: '20px' } : {}),
                   ...(l.position === 'bottom-right' ? { bottom: '20px', right: '20px' } : {}),
                   ...(l.position === 'center' ? { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' } : {}),
                   ...(l.position === 'custom' ? { top: l.top || '0px', left: l.left || '0px' } : {}),
                   ...(() => {
                      try {
                        return JSON.parse(l.style || "{}");
                      } catch(e) {
                        return {};
                      }
                   })()
                 }}
               >
                 {l.type === 'html' ? (
                   <div dangerouslySetInnerHTML={{ __html: l.content }} />
                 ) : (l.type === 'text' ? (
                   <span>{l.content}</span>
                 ) : (
                   <img src={l.content} alt="layer" />
                 ))}
               </div>
             ))}
          </div>

          {/* Custom Toast for Vidstack */}
          {config.toast.enabled && config.toast.sampleMessage && (
            <div 
              className="vds-toast absolute z-50 pointer-events-none transition-all duration-300 flex items-center justify-center"
              style={{
                backgroundColor: config.toast.bgColor,
                color: config.toast.textColor,
                borderRadius: config.toast.borderRadius,
                padding: config.toast.padding,
                border: `${config.toast.borderWidth}px solid ${config.toast.borderColor}`,
                boxShadow: config.toast.shadow ? '0 4px 12px rgba(0,0,0,0.5)' : 'none',
                ...(config.toast.position === 'top-left' ? { top: '20px', left: '20px' } : {}),
                ...(config.toast.position === 'top-right' ? { top: '20px', right: '20px' } : {}),
                ...(config.toast.position === 'top-center' ? { top: '20px', left: '50%', transform: 'translateX(-50%)' } : {}),
                ...(config.toast.position === 'bottom-left' ? { bottom: '20px', left: '20px' } : {}),
                ...(config.toast.position === 'bottom-right' ? { bottom: '20px', right: '20px' } : {}),
                ...(config.toast.position === 'center' ? { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' } : {}),
              }}
            >
              {config.toast.sampleMessage}
            </div>
          )}

          {/* Custom Pro Buttons for Vidstack */}
        <Controls.Root className="vds-controls absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
           <Controls.Group className="vds-controls-group absolute bottom-4 right-4 flex items-center gap-2 pointer-events-auto">
              {config.customControls.map(c => (
                <button
                  key={c.id}
                  className="vds-button p-2 hover:bg-white/10 rounded transition-colors"
                  dangerouslySetInnerHTML={{ __html: c.html }}
                  title={c.tooltip}
                  onClick={() => {
                    if (c.clickCode) {
                      try {
                        const fn = new Function("player", c.clickCode.replace(/art\./g, 'player.'));
                        fn(playerRef.current);
                      } catch(e) {
                        console.error("Vidstack custom button error:", e);
                      }
                    }
                  }}
                />
              ))}
           </Controls.Group>
        </Controls.Root>

        <style dangerouslySetInnerHTML={{ __html: `
          @font-face {
            font-family: 'CustomPlayerFont';
            src: url('${config.typography.customFontUrl}');
            font-display: swap;
          }
          
          .vds-player {
            font-family: ${config.typography.customFontUrl ? "'CustomPlayerFont', " : ""}${config.typography.fontFamily} !important;
            background-color: #000 !important;
          }

          /* Vidstack Glassmorphism */
          .media-glass-enabled .vds-video-layout,
          .media-glass-enabled .vds-controls-group,
          .media-glass-enabled .vds-menu-items {
            --vds-video-controls-bg: ${config.theme.controlsBg.includes('rgba') 
              ? config.theme.controlsBg.replace(/rgba\(([\d, ]+),[\d.]+\)$/, "rgba($1," + (config.glass.bgOpacity / 100) + ")")
              : config.theme.controlsBg} !important;
            --vds-menu-bg: ${config.theme.controlsBg.includes('rgba') 
              ? config.theme.controlsBg.replace(/rgba\(([\d, ]+),[\d.]+\)$/, "rgba($1," + (config.glass.bgOpacity / 100) + ")")
              : config.theme.controlsBg} !important;
            backdrop-filter: blur(${config.glass.blurAmount}px) saturate(180%) !important;
            -webkit-backdrop-filter: blur(${config.glass.blurAmount}px) saturate(180%) !important;
            border-radius: ${config.glass.borderRadius}px !important;
          }
          
          .media-glass-enabled .vds-controls-group {
             margin: 10px !important;
             padding: 5px !important;
             border: 1px solid rgba(255, 255, 255, 0.1) !important;
          }

          .vds-slider-value {
            background-color: var(--video-slider-value-fill) !important;
          }

          .vds-slider-buffer {
            background-color: var(--video-slider-value-bg) !important;
          }

          .vds-button, .vds-menu-button {
            color: var(--video-text-color) !important;
          }

          .vds-time {
            color: var(--video-text-color) !important;
            font-size: ${config.typography.fontSize}px !important;
          }
          
          .vds-controls {
            --video-control-height: ${config.layout.controlBarHeight}px !important;
          }
          
          /* User Custom Icons */
          ${config.icons.customSvgs.play ? `.vds-play-icon { content: url('data:image/svg+xml;utf8,${encodeURIComponent(config.icons.customSvgs.play)}'); }` : ''}
          ${config.icons.customSvgs.pause ? `.vds-pause-icon { content: url('data:image/svg+xml;utf8,${encodeURIComponent(config.icons.customSvgs.pause)}'); }` : ''}
        ` }} />
      </MediaPlayer>
    </div>
  );
}
