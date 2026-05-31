"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Track } from "@/types/track";

export type RepeatMode = "off" | "all" | "one";

export function useAudioPlayer(trackList: Track[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying]       = useState(false);
  const [currentTime, setCurrentTime]   = useState(0);
  const [duration, setDuration]         = useState(trackList[0]?.duration ?? 0);
  const [volume, setVolume]             = useState(80);
  const [isMuted, setIsMuted]           = useState(false);
  const [speed, setSpeed]               = useState(1);
  const [shuffle, setShuffle]           = useState(false);
  const [repeat, setRepeat]             = useState<RepeatMode>("off");

  const audioRef   = useRef<HTMLAudioElement | null>(null);
  const prevVolRef = useRef(80);
  // refs para simulated timer (faixas sem src)
  const timerRef      = useRef<ReturnType<typeof setInterval> | null>(null);
  const fakeTimeRef   = useRef(0);

  const track = trackList[currentIndex];
  const isReal = !!track?.src;

  /* ── formato mm:ss ── */
  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  /* ── inicializa o elemento <audio> assim que o componente monta ── */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // carrega a primeira faixa se tiver src
    if (track?.src) {
      audio.src = track.src;
      audio.volume = 0.8;
      audio.load();
    }

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || track?.duration || 0);
    const onEnded = () => handleTrackEndReal();

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── timer simulado (para faixas sem src) ── */
  const stopSimTimer = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  const startSimTimer = useCallback((speedVal: number, dur: number) => {
    stopSimTimer();
    timerRef.current = setInterval(() => {
      fakeTimeRef.current = Math.min(fakeTimeRef.current + speedVal, dur);
      setCurrentTime(fakeTimeRef.current);
      if (fakeTimeRef.current >= dur) {
        stopSimTimer();
        // chama handleTrackEnd via estado
        setIsPlaying(false);
      }
    }, 1000);
  }, [stopSimTimer]);

  /* ── fim de faixa (audio real — via evento "ended") ── */
  const handleTrackEndReal = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex((ci) => {
      const len = trackList.length;
      if (repeat === "one") {
        audioRef.current?.play();
        setIsPlaying(true);
        return ci;
      }
      let next: number;
      if (shuffle) next = Math.floor(Math.random() * len);
      else if (ci < len - 1) next = ci + 1;
      else if (repeat === "all") next = 0;
      else return ci;

      const t = trackList[next];
      if (audioRef.current && t.src) {
        audioRef.current.src = t.src;
        audioRef.current.load();
        audioRef.current.play();
        setIsPlaying(true);
        setCurrentTime(0);
        setDuration(t.duration);
      }
      return next;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat, shuffle, trackList]);

  /* ── carregar faixa ── */
  const loadTrack = useCallback((index: number, autoPlay = false) => {
    const t = trackList[index];
    stopSimTimer();
    fakeTimeRef.current = 0;
    setCurrentIndex(index);
    setCurrentTime(0);
    setDuration(t.duration);

    if (audioRef.current) {
      if (t.src) {
        audioRef.current.src = t.src;
        audioRef.current.volume = isMuted ? 0 : volume / 100;
        audioRef.current.playbackRate = speed;
        audioRef.current.load();
        if (autoPlay) {
          audioRef.current.play().catch(() => {});
          setIsPlaying(true);
        } else {
          setIsPlaying(false);
        }
      } else {
        audioRef.current.src = "";
        if (autoPlay) {
          startSimTimer(speed, t.duration);
          setIsPlaying(true);
        } else {
          setIsPlaying(false);
        }
      }
    }
  }, [trackList, isMuted, volume, speed, stopSimTimer, startSimTimer]);

  /* ── play / pause ── */
  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    setIsPlaying((prev) => {
      const next = !prev;
      if (isReal && audio) {
        if (next) audio.play().catch(() => {});
        else audio.pause();
      } else {
        if (next) startSimTimer(speed, duration);
        else stopSimTimer();
      }
      return next;
    });
  }, [isReal, speed, duration, startSimTimer, stopSimTimer]);

  /* ── seek ── */
  const seek = useCallback((value: number) => {
    setCurrentTime(value);
    if (isReal && audioRef.current) {
      audioRef.current.currentTime = value;
    } else {
      fakeTimeRef.current = value;
    }
  }, [isReal]);

  const skip = useCallback((seconds: number) => {
    setCurrentTime((t) => {
      const next = Math.max(0, Math.min(duration, t + seconds));
      if (isReal && audioRef.current) audioRef.current.currentTime = next;
      else fakeTimeRef.current = next;
      return next;
    });
  }, [duration, isReal]);

  /* ── prev / next ── */
  const prev = useCallback(() => {
    if (currentTime > 3) { seek(0); return; }
    const i = (currentIndex - 1 + trackList.length) % trackList.length;
    loadTrack(i, isPlaying);
  }, [currentTime, currentIndex, trackList.length, loadTrack, isPlaying, seek]);

  const next = useCallback(() => {
    const i = shuffle
      ? Math.floor(Math.random() * trackList.length)
      : (currentIndex + 1) % trackList.length;
    loadTrack(i, isPlaying);
  }, [shuffle, currentIndex, trackList.length, loadTrack, isPlaying]);

  /* ── volume ── */
  const changeVolume = useCallback((v: number) => {
    setVolume(v);
    prevVolRef.current = v || prevVolRef.current;
    setIsMuted(v === 0);
    if (audioRef.current) audioRef.current.volume = v / 100;
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((m) => {
      const next = !m;
      const newVol = next ? 0 : prevVolRef.current;
      setVolume(newVol);
      if (audioRef.current) audioRef.current.volume = newVol / 100;
      return next;
    });
  }, []);

  /* ── velocidade ── */
  const changeSpeed = useCallback((s: number) => {
    setSpeed(s);
    if (audioRef.current) audioRef.current.playbackRate = s;
  }, []);

  /* ── repeat ── */
  const cycleRepeat = useCallback(() => {
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));
  }, []);

  /* ── sync evento "ended" sempre que repeat/shuffle mudam ── */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.removeEventListener("ended", handleTrackEndReal);
    audio.addEventListener("ended", handleTrackEndReal);
    return () => audio.removeEventListener("ended", handleTrackEndReal);
  }, [handleTrackEndReal]);

  /* ── cleanup ── */
  useEffect(() => () => stopSimTimer(), [stopSimTimer]);

  return {
    track,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    speed,
    shuffle,
    repeat,
    fmt,
    togglePlay,
    seek,
    skip,
    prev,
    next,
    loadTrack,
    changeVolume,
    toggleMute,
    changeSpeed,
    cycleRepeat,
    setShuffle,
    audioRef,
  };
}
