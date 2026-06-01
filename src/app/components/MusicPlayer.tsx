"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TeddyHeadphones, SparkleSticker } from "./StickerSystem";

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(220); // Fallback: 3:40
  const [floatingNotes, setFloatingNotes] = useState<number[]>([]);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const noteIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Direct stream URL for "Those Eyes" by New West
  const audioSrc = "https://files.cvaultx.com/wp-content/uploads/music/2023/03/New_West_-_Those_Eyes_CeeNaija.com_.mp3";

  useEffect(() => {
    // Instantiate actual audio element
    audioRef.current = new Audio(audioSrc);
    audioRef.current.preload = "metadata";

    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      if (noteIntervalRef.current) clearInterval(noteIntervalRef.current);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    // Clean up on component unmount
    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      if (noteIntervalRef.current) clearInterval(noteIntervalRef.current);
    };
  }, []);

  const currentTime = audioRef.current ? Math.floor(audioRef.current.currentTime) : 0;

  const formatTime = (s: number) => {
    if (isNaN(s) || s < 0) return "00:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const startPlaying = () => {
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.warn("Audio playback was blocked or failed:", err);
      });
    }

    // Trigger drifting music note particles in the background
    noteIntervalRef.current = setInterval(() => {
      setFloatingNotes((prev) => [...prev.slice(-4), Date.now()]);
    }, 1500);
  };

  const stopPlaying = () => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (noteIntervalRef.current) {
      clearInterval(noteIntervalRef.current);
    }
  };

  // Skip 10s forward
  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(audioRef.current.currentTime + 10, duration);
    }
  };

  // Skip 10s backward
  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(audioRef.current.currentTime - 10, 0);
    }
  };

  return (
    <section
      id="our-song"
      className="py-24 px-6 md:px-16 lg:px-24 bg-[#FCEEEF]/25 border-y border-[#FBC5C5]/10 relative overflow-hidden"
    >
      {/* Sparkles background elements */}
      <SparkleSticker className="absolute top-12 right-[15%] w-5 h-5" delay={0} />
      <SparkleSticker className="absolute bottom-16 left-[10%] w-4 h-4" delay={1.5} />

      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Left — Section Label + Aesthetic Sticker */}
        <div className="flex-shrink-0 space-y-4 text-left">
          <span className="text-[10px] font-semibold tracking-[0.22em] text-[#D5A6A6] uppercase">
            Our Playlist
          </span>
          <h2 className="font-serif-romantic text-3xl md:text-4xl font-medium text-[#2C2523] leading-tight">
            The song that
            <br />
            reminds me
            <br />
            of you <span className="text-[#FBC5C5]">♡</span>
          </h2>

          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pt-2"
          >
            <TeddyHeadphones className="w-24 h-24" />
          </motion.div>
        </div>

        {/* Center — Rotating Vinyl Record */}
        <div className="relative flex-shrink-0">
          <div className="w-[220px] h-[220px] md:w-[280px] md:h-[280px] bg-[#FCEEEF] rounded-2xl p-6 shadow-soft border border-[#FBC5C5]/15 relative">
            <motion.div
              animate={isPlaying ? { rotate: 360 } : {}}
              transition={isPlaying ? { duration: 4, repeat: Infinity, ease: "linear" } : {}}
              className="vinyl-record w-full h-full relative"
            >
              {/* Record Label with pulsing heart center */}
              <div className="vinyl-label">
                <motion.div
                  animate={isPlaying ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-8 h-8 filter drop-shadow-[0_1px_3px_rgba(213,166,166,0.5)]">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>

            {/* Tonearm needle tracking on the record */}
            <motion.div
              animate={{ rotate: isPlaying ? 24 : 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute top-2 right-4 w-2 h-[45%] bg-[#2C2523] rounded-full origin-top"
              style={{ transformOrigin: "top center" }}
            />
            <div className="absolute top-1 right-3 w-4 h-4 rounded-full bg-[#2C2523] border-2 border-[#FAF8F5]" />
          </div>

          {/* Drifting music note particles */}
          <AnimatePresence>
            {floatingNotes.map((id, idx) => (
              <motion.span
                key={id}
                initial={{ y: 0, x: 0, opacity: 0, scale: 0.5 }}
                animate={{
                  y: -80,
                  x: ((idx % 6) - 2.5) * 15,
                  opacity: [0, 1, 0.8, 0],
                  scale: 1,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="absolute top-0 right-10 text-lg text-[#FBC5C5] pointer-events-none select-none"
              >
                ♫
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Right — Song Info + Live Audio Controls */}
        <div className="flex-1 space-y-6 min-w-0 w-full">
          <div>
            <h3 className="font-serif-romantic text-2xl sm:text-3xl font-semibold text-[#2C2523] tracking-wide">
              Those Eyes
            </h3>
            <p className="text-xs font-medium text-[#D5A6A6] mt-1.5 uppercase tracking-widest">
              New West
            </p>
          </div>

          {/* Live Waveform animation */}
          <div className="waveform-container select-none">
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                className={`waveform-bar ${!isPlaying ? 'waveform-bar-inactive' : ''}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              />
            ))}
          </div>

          {/* Music player buttons */}
          <div className="flex items-center gap-5">
            {/* Skip Back */}
            <button 
              onClick={skipBackward}
              className="p-2.5 rounded-full hover:bg-[#FCEEEF] text-[#2C2523]/60 hover:text-[#2C2523] transition-colors"
              aria-label="Skip backward"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={() => {
                if (isPlaying) stopPlaying();
                else startPlaying();
              }}
              className="w-14 h-14 rounded-full bg-[#FBC5C5] hover:bg-[#f0b4b4] text-white flex items-center justify-center shadow-soft transition-all duration-300 animate-pulse-glow"
              aria-label={isPlaying ? "Pause music" : "Play music"}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            {/* Skip Forward */}
            <button 
              onClick={skipForward}
              className="p-2.5 rounded-full hover:bg-[#FCEEEF] text-[#2C2523]/60 hover:text-[#2C2523] transition-colors"
              aria-label="Skip forward"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
            </button>
          </div>

          {/* Sync'd Audio Progress Bar */}
          <div className="space-y-2">
            <div className="progress-bar-track relative cursor-pointer group">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold tracking-widest text-[#D5A6A6]">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Cursive quote sticker */}
          <motion.div
            animate={{ rotate: [2, 4, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="bg-[#FFF8DC] p-3 rounded shadow-sm border border-[#F5D4A0]/25 inline-block transform rotate-3 max-w-[200px] select-none"
          >
            <p className="font-cursive-romantic text-base text-[#2C2523]/70 leading-normal">
              Every note
              <br />
              reminds me
              <br />
              of you ♡
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
