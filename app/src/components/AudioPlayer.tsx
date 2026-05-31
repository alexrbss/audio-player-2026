"use client";

import {
  SkipBack, SkipForward, Play, Pause,
  Shuffle, Repeat, Repeat1, RotateCcw, RotateCw,
} from "lucide-react";
import { tracks } from "@/data/tracks";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { PlaylistItem } from "@/components/PlaylistItem";
import { SeekBar } from "@/components/SeekBar";
import { VolumeControl } from "@/components/VolumeControl";

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function AudioPlayer() {
  const player = useAudioPlayer(tracks);

  const {
    track, currentIndex, isPlaying, currentTime, duration,
    volume, isMuted, speed, shuffle, repeat, fmt,
    togglePlay, seek, skip, prev, next, loadTrack,
    changeVolume, toggleMute, changeSpeed, cycleRepeat, setShuffle,
    audioRef,
  } = player;

  const RepeatIcon = repeat === "one" ? Repeat1 : Repeat;

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4 md:p-8">
      {/* hidden audio element (activates when src is provided) */}
      <audio ref={audioRef} preload="metadata" />

      <div className="w-full max-w-[480px] flex flex-col gap-4">

        {/* header */}
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xs font-mono text-[#444] tracking-widest uppercase">
            Audio Player
          </h1>
          <span className="text-xs font-mono text-[#333]">
            {currentIndex + 1} / {tracks.length}
          </span>
        </div>

        {/* now playing card */}
        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-5 flex flex-col gap-5">

          {/* cover + info */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#1a1a00] border border-[#e8c547]/20 flex items-center justify-center text-3xl flex-shrink-0">
              {track.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-semibold text-[#f0ede8] truncate leading-tight">
                {track.title}
              </p>
              <p className="text-sm text-[#555] truncate mt-0.5">{track.artist}</p>
              <p className="text-xs text-[#333] truncate mt-0.5">{track.album}</p>
            </div>
          </div>

          {/* seek bar */}
          <SeekBar value={currentTime} max={duration} onChange={seek} fmt={fmt} />

          {/* main controls */}
          <div className="flex items-center justify-center gap-2">
            {/* shuffle */}
            <button
              onClick={() => setShuffle((s) => !s)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
                shuffle ? "text-[#e8c547]" : "text-[#333] hover:text-[#666]"
              }`}
              aria-label="Aleatório"
              title="Aleatório"
            >
              <Shuffle size={15} />
            </button>

            {/* prev */}
            <button
              onClick={prev}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-[#888] hover:text-[#f0ede8] hover:bg-[#1e1e1e] transition-colors"
              aria-label="Faixa anterior"
            >
              <SkipBack size={18} />
            </button>

            {/* back 10s */}
            <button
              onClick={() => skip(-10)}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-[#666] hover:text-[#aaa] hover:bg-[#1e1e1e] transition-colors"
              aria-label="Voltar 10 segundos"
              title="-10s"
            >
              <RotateCcw size={16} />
            </button>

            {/* play/pause */}
            <button
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#e8c547] hover:bg-[#f0d060] text-[#0a0a0a] transition-colors shadow-lg"
              aria-label={isPlaying ? "Pausar" : "Reproduzir"}
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>

            {/* fwd 10s */}
            <button
              onClick={() => skip(10)}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-[#666] hover:text-[#aaa] hover:bg-[#1e1e1e] transition-colors"
              aria-label="Avançar 10 segundos"
              title="+10s"
            >
              <RotateCw size={16} />
            </button>

            {/* next */}
            <button
              onClick={next}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-[#888] hover:text-[#f0ede8] hover:bg-[#1e1e1e] transition-colors"
              aria-label="Próxima faixa"
            >
              <SkipForward size={18} />
            </button>

            {/* repeat */}
            <button
              onClick={cycleRepeat}
              className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
                repeat !== "off" ? "text-[#e8c547]" : "text-[#333] hover:text-[#666]"
              }`}
              aria-label={`Repetir: ${repeat}`}
              title={repeat === "off" ? "Sem repetição" : repeat === "all" ? "Repetir tudo" : "Repetir uma"}
            >
              <RepeatIcon size={15} />
            </button>
          </div>

          {/* volume + speed */}
          <div className="flex items-center gap-4">
            <VolumeControl
              volume={volume}
              isMuted={isMuted}
              onChange={changeVolume}
              onToggleMute={toggleMute}
            />

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-[#444]">vel.</span>
              <select
                value={speed}
                onChange={(e) => changeSpeed(Number(e.target.value))}
                className="text-xs bg-[#1a1a1a] border border-[#2a2a2a] text-[#888] rounded-md px-2 py-1 outline-none cursor-pointer hover:border-[#3a3a3a] transition-colors"
                aria-label="Velocidade de reprodução"
              >
                {SPEEDS.map((s) => (
                  <option key={s} value={s}>{s}×</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* playlist */}
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-mono text-[#333] tracking-widest uppercase px-1 mb-1">
            Playlist
          </p>
          {tracks.map((t, i) => (
            <PlaylistItem
              key={t.id}
              track={t}
              index={i}
              isActive={i === currentIndex}
              isPlaying={isPlaying}
              fmt={fmt}
              onSelect={() => loadTrack(i, true)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
