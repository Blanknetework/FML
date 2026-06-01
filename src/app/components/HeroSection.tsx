"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TeddySticker, FlowerSticker, HeartSticker,
  SparkleSticker, BunnySticker,
} from "./StickerSystem";

export const HeroSection = ({ 
  onBeginClick,
  onSongClick 
}: { 
  onBeginClick: () => void;
  onSongClick: () => void;
}) => {
  return (
    <section
      id="hero"
      className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-16 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Floating sparkles */}
      <SparkleSticker className="absolute top-32 left-[12%] w-6 h-6" delay={0} />
      <SparkleSticker className="absolute top-48 right-[22%] w-4 h-4" delay={1} />
      <SparkleSticker className="absolute bottom-32 left-[25%] w-5 h-5" delay={2} />

      {/* Left side — Text content */}
      <div className="flex-1 text-center md:text-left z-10 max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-5"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCEEEF]/60 border border-[#FBC5C5]/20">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D5A6A6] uppercase">
              Happy Monthsary, My Love ♡
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-serif-romantic text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-[#2C2523] leading-[1.05]">
            For My{" "}
            <br />
            <span className="relative inline-block">
              Love
              <HeartSticker className="w-10 h-10 md:w-12 md:h-12 absolute -top-2 -right-12 md:-right-14" />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="font-serif-romantic italic text-lg md:text-xl text-[#2C2523]/60 font-light max-w-sm leading-relaxed">
            Every moment with you
            <br />
            became my favorite memory.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
            <button
              onClick={onBeginClick}
              className="px-6 py-3 rounded-full bg-[#FBC5C5] text-[#2C2523] text-sm font-medium shadow-soft hover:bg-[#f0b4b4] transition-all duration-300 flex items-center gap-2 hover:shadow-md"
            >
              Let&apos;s Begin
              <svg viewBox="0 0 24 24" fill="#2C2523" className="w-3.5 h-3.5">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
            <button 
              onClick={onSongClick}
              className="px-6 py-3 rounded-full bg-white text-[#2C2523] text-sm font-medium border border-[#F5EFEB] hover:bg-[#F5EFEB]/50 transition-all duration-300 flex items-center gap-2 shadow-soft"
            >
              <svg viewBox="0 0 24 24" fill="#2C2523" className="w-3.5 h-3.5">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#2C2523" strokeWidth="2" />
                <polygon points="10,8 16,12 10,16" fill="#2C2523" />
              </svg>
              Our Song
            </button>
          </div>

          {/* Handwritten doodle */}
          <div className="pt-4 relative select-none">
            <motion.span
              initial={{ opacity: 0, rotate: -10 }}
              animate={{ opacity: 1, rotate: -6 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="font-cursive-romantic text-xl md:text-2xl text-[#D5A6A6]/80 inline-block"
            >
              you + me
              <br />
              forever ♡
            </motion.span>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-6 md:left-16 hidden md:flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#D5A6A6]/50 uppercase transform -rotate-90 origin-left">
          <span>Scroll Down</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 rotate-90">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      </div>

      {/* Right side — Polaroid photo + stickers */}
      <div className="flex-1 flex justify-center items-center z-10 relative w-full px-4 sm:px-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="relative"
        >
          {/* Flower sticker top-right of polaroid */}
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-4 z-20"
          >
            <FlowerSticker className="w-10 h-10" />
          </motion.div>

          {/* Second flower */}
          <motion.div
            animate={{ y: [0, -4, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-8 -right-6 sm:-right-12 z-20 hidden sm:block"
          >
            <FlowerSticker className="w-8 h-8" />
          </motion.div>

          {/* Polaroid */}
          <div className="bg-white p-4 sm:p-5 pb-14 sm:pb-16 shadow-polaroid rounded-sm max-w-[280px] sm:max-w-[320px] md:max-w-[360px] w-full border border-[#F5EFEB]/60 group relative">
            {/* Washi tape */}
            <div className="washi-tape top-[-14px] left-[30%]" />

            {/* Photo */}
            <div className="w-full aspect-[4/5] rounded-sm overflow-hidden bg-[#F5EFEB] relative">
              <img
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop"
                alt="Romantic moment"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-300/10 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Polaroid caption */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
              <span className="font-cursive-romantic text-lg text-[#2C2523]/70">Us ♡</span>
              <span className="font-serif-romantic text-[10px] text-[#D5A6A6]">2025.10.14</span>
            </div>
          </div>

          {/* Teddy sticker overlapping bottom-right */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-10 z-20"
          >
            <TeddySticker className="w-16 h-16 sm:w-24 sm:h-24" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
