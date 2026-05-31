"use client";

import { useRef, useEffect } from "react";
import { Volume, Volume1, Volume2, VolumeX } from "lucide-react";

interface Props {
  volume: number;
  isMuted: boolean;
  onChange: (v: number) => void;
  onToggleMute: () => void;
}

export function VolumeControl({ volume, isMuted, onChange, onToggleMute }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.setProperty("--progress", `${isMuted ? 0 : volume}%`);
    }
  }, [volume, isMuted]);

  const Icon = isMuted || volume === 0 ? VolumeX : volume < 33 ? Volume : volume < 66 ? Volume1 : Volume2;

  return (
    <div className="flex items-center gap-2 flex-1">
      <button
        onClick={onToggleMute}
        className="text-[#555] hover:text-[#aaa] transition-colors flex-shrink-0"
        aria-label={isMuted ? "Desmutar" : "Mutar"}
      >
        <Icon size={16} />
      </button>
      <input
        ref={inputRef}
        type="range"
        className="vol"
        min={0}
        max={100}
        step={1}
        value={isMuted ? 0 : volume}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Volume"
      />
      <span className="text-xs font-mono text-[#444] w-8 text-right flex-shrink-0">
        {isMuted ? "0%" : `${volume}%`}
      </span>
    </div>
  );
}
