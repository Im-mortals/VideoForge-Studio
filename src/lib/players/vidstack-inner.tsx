"use client";

import { MediaPlayer, MediaProvider, DefaultVideoLayout, defaultLayoutIcons } from "@vidstack/react";
import "@vidstack/react/player/styles/default/theme.css";
import "@vidstack/react/player/styles/default/layouts/video.css";
import type { EditorConfig } from "@/store/editor-store";

interface Props {
  config: EditorConfig;
}

export default function VidstackInner({ config }: Props) {
  return (
    <MediaPlayer
      src={config.videoUrl}
      autoPlay={config.features.autoplay}
      muted={config.features.mutedStart}
      loop={config.features.loop}
      playsInline
      style={{ width: "100%", aspectRatio: "16/9" }}
    >
      <MediaProvider />
      <DefaultVideoLayout icons={defaultLayoutIcons} />
    </MediaPlayer>
  );
}
