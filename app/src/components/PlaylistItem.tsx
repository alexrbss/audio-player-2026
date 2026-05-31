"use client";

import { Track } from "@/types/track";

interface Props {
  track: Track;
  index: number;
  isActive: boolean;
  isPlaying: boolean;
  fmt: (s: number) => string;
  onSelect: () => void;
}

export function PlaylistItem({ track, index, isActive, isPlaying, fmt, onSelect }: Props) {
  return (
    <button
      onClick={onSelect}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left
        border transition-all duration-150 group
        ${isActive
          ? "bg-[#1a1a00] border-[#e8c547]/40"
          : "bg-[#111] border-[#1e1e1e] hover:bg-[#161616] hover:border-[#2a2a2a]"
        }
      `}
    >
      {/* number / animation */}
      <div className="w-5 flex items-end justify-center flex-shrink-0 h-4">
        {isActive ? (
          <div className={`bar-anim flex items-end gap-[2px] ${!isPlaying ? "paused" : ""}`}>
            <span />
            <span />
            <span />
          </div>
        ) : (
          <span className="text-xs font-mono text-[#444] group-hover:text-[#666]">
            {index + 1}
          </span>
        )}
      </div>

      {/* emoji cover */}
      <div className="w-8 h-8 rounded flex items-center justify-center text-lg bg-[#1e1e1e] flex-shrink-0">
        {track.emoji}
      </div>

      {/* info */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${isActive ? "text-[#e8c547]" : "text-[#d0cdc8]"}`}>
          {track.title}
        </p>
        <p className="text-xs text-[#555] truncate mt-0.5">{track.artist}</p>
      </div>

      {/* duration */}
      <span className="text-xs font-mono text-[#444] flex-shrink-0">{fmt(track.duration)}</span>
    </button>
  );
}
