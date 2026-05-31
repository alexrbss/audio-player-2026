"use client";

import { useRef, useEffect } from "react";

interface Props {
  value: number;
  max: number;
  onChange: (v: number) => void;
  fmt: (s: number) => string;
}

export function SeekBar({ value, max, onChange, fmt }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      const pct = max > 0 ? (value / max) * 100 : 0;
      inputRef.current.style.setProperty("--progress", `${pct}%`);
    }
  }, [value, max]);

  return (
    <div className="flex flex-col gap-1">
      <input
        ref={inputRef}
        type="range"
        className="seek"
        min={0}
        max={max}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Progresso da música"
      />
      <div className="flex justify-between text-xs font-mono text-[#555]">
        <span>{fmt(value)}</span>
        <span>{fmt(max)}</span>
      </div>
    </div>
  );
}
