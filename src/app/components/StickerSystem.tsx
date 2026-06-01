"use client";

import React from "react";
import { motion } from "framer-motion";

/* ─────────────────────────────────────────────
   REUSABLE STICKER COMPONENT SYSTEM
   All stickers: soft, aesthetic, scrapbook-inspired
   ───────────────────────────────────────────── */

interface StickerProps {
  className?: string;
  style?: React.CSSProperties;
}

// ── Teddy Bear ──
export const TeddySticker = ({ className = "w-20 h-20", style }: StickerProps) => (
  <motion.div
    whileHover={{ rotate: [-2, 2, -2], scale: 1.05 }}
    className={`inline-block select-none pointer-events-auto ${className}`}
    style={style}
  >
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_2px_6px_rgba(44,37,35,0.08)]">
      <circle cx="28" cy="28" r="14" fill="#D2B48C" stroke="#C4956A" strokeWidth="2" />
      <circle cx="28" cy="28" r="7" fill="#FBC5C5" opacity="0.6" />
      <circle cx="72" cy="28" r="14" fill="#D2B48C" stroke="#C4956A" strokeWidth="2" />
      <circle cx="72" cy="28" r="7" fill="#FBC5C5" opacity="0.6" />
      <circle cx="50" cy="52" r="32" fill="#E6C29E" stroke="#C4956A" strokeWidth="2" />
      <ellipse cx="50" cy="63" rx="12" ry="9" fill="#FFF8F0" stroke="#C4956A" strokeWidth="1.5" />
      <circle cx="50" cy="60" r="2.5" fill="#C4956A" />
      <path d="M46,64 Q50,68 54,64" stroke="#C4956A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <circle cx="38" cy="47" r="3" fill="#3A2010" />
      <circle cx="38" cy="46" r="1" fill="#FFF" opacity="0.6" />
      <circle cx="62" cy="47" r="3" fill="#3A2010" />
      <circle cx="62" cy="46" r="1" fill="#FFF" opacity="0.6" />
      <ellipse cx="30" cy="54" rx="5" ry="3.5" fill="#FBC5C5" opacity="0.5" />
      <ellipse cx="70" cy="54" rx="5" ry="3.5" fill="#FBC5C5" opacity="0.5" />
      <path d="M42,78 L50,82 L58,78 L58,86 L50,82 L42,86 Z" fill="#FBC5C5" stroke="#D5A6A6" strokeWidth="1" />
      <circle cx="50" cy="82" r="2" fill="#FFF" />
    </svg>
  </motion.div>
);

// ── Teddy with Headphones (for Music Section) ──
export const TeddyHeadphones = ({ className = "w-24 h-24", style }: StickerProps) => (
  <motion.div
    animate={{ y: [0, -4, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    className={`inline-block select-none pointer-events-none ${className}`}
    style={style}
  >
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_2px_6px_rgba(44,37,35,0.08)]">
      <circle cx="35" cy="35" r="12" fill="#D2B48C" stroke="#C4956A" strokeWidth="2" />
      <circle cx="35" cy="35" r="6" fill="#FBC5C5" opacity="0.5" />
      <circle cx="85" cy="35" r="12" fill="#D2B48C" stroke="#C4956A" strokeWidth="2" />
      <circle cx="85" cy="35" r="6" fill="#FBC5C5" opacity="0.5" />
      <circle cx="60" cy="58" r="28" fill="#E6C29E" stroke="#C4956A" strokeWidth="2" />
      <ellipse cx="60" cy="68" rx="10" ry="7" fill="#FFF8F0" stroke="#C4956A" strokeWidth="1.5" />
      <circle cx="60" cy="65" r="2" fill="#C4956A" />
      <path d="M56,70 Q60,73 64,70" stroke="#C4956A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <circle cx="50" cy="53" r="2.5" fill="#3A2010" />
      <circle cx="70" cy="53" r="2.5" fill="#3A2010" />
      <ellipse cx="43" cy="60" rx="4" ry="3" fill="#FBC5C5" opacity="0.5" />
      <ellipse cx="77" cy="60" rx="4" ry="3" fill="#FBC5C5" opacity="0.5" />
      {/* Headphones */}
      <path d="M32,48 Q32,22 60,20 Q88,22 88,48" stroke="#2C2523" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="26" y="42" width="12" height="16" rx="4" fill="#2C2523" />
      <rect x="28" y="44" width="8" height="12" rx="3" fill="#FBC5C5" />
      <rect x="82" y="42" width="12" height="16" rx="4" fill="#2C2523" />
      <rect x="84" y="44" width="8" height="12" rx="3" fill="#FBC5C5" />
    </svg>
  </motion.div>
);

// ── Bunny ──
export const BunnySticker = ({ className = "w-16 h-16", style }: StickerProps) => (
  <motion.div
    whileHover={{ rotate: [2, -2, 2], scale: 1.05 }}
    className={`inline-block select-none pointer-events-auto ${className}`}
    style={style}
  >
    <svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_2px_6px_rgba(44,37,35,0.06)]">
      <rect x="28" y="5" width="14" height="36" rx="7" fill="#FFF" stroke="#D5A6A6" strokeWidth="2" />
      <rect x="31" y="10" width="8" height="24" rx="4" fill="#FCEEEF" />
      <rect x="58" y="5" width="14" height="36" rx="7" fill="#FFF" stroke="#D5A6A6" strokeWidth="2" />
      <rect x="61" y="10" width="8" height="24" rx="4" fill="#FCEEEF" />
      <circle cx="50" cy="60" r="28" fill="#FFF" stroke="#D5A6A6" strokeWidth="2" />
      <circle cx="50" cy="82" r="18" fill="#FFF" stroke="#D5A6A6" strokeWidth="2" />
      <circle cx="40" cy="55" r="2.5" fill="#2C2523" />
      <circle cx="60" cy="55" r="2.5" fill="#2C2523" />
      <circle cx="32" cy="62" r="4" fill="#FBC5C5" opacity="0.6" />
      <circle cx="68" cy="62" r="4" fill="#FBC5C5" opacity="0.6" />
      <path d="M48,61 L52,61 L50,63 Z" fill="#D5A6A6" />
      <path d="M50,63 Q48,65 47,64 M50,63 Q52,65 53,64" stroke="#D5A6A6" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M50,38 C49,36 46,36 46,38 C46,40 50,42 50,42 C50,42 54,40 54,38 C54,36 51,36 50,38 Z" fill="#FBC5C5" />
    </svg>
  </motion.div>
);

// ── Puppy / Dog Sticker (matching reference) ──
export const PuppySticker = ({ className = "w-20 h-20", style }: StickerProps) => (
  <motion.div
    animate={{ rotate: [0, 3, -3, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    className={`inline-block select-none pointer-events-none ${className}`}
    style={style}
  >
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_2px_6px_rgba(44,37,35,0.06)]">
      {/* Floppy ears */}
      <ellipse cx="22" cy="40" rx="12" ry="18" fill="#E6C29E" stroke="#C4956A" strokeWidth="1.5" transform="rotate(-15 22 40)" />
      <ellipse cx="78" cy="40" rx="12" ry="18" fill="#E6C29E" stroke="#C4956A" strokeWidth="1.5" transform="rotate(15 78 40)" />
      {/* Head */}
      <circle cx="50" cy="45" r="26" fill="#F5E6D3" stroke="#C4956A" strokeWidth="1.5" />
      {/* Body */}
      <ellipse cx="50" cy="78" rx="22" ry="16" fill="#F5E6D3" stroke="#C4956A" strokeWidth="1.5" />
      {/* Eyes */}
      <circle cx="40" cy="42" r="3" fill="#3A2010" />
      <circle cx="40" cy="41" r="1" fill="#FFF" opacity="0.6" />
      <circle cx="60" cy="42" r="3" fill="#3A2010" />
      <circle cx="60" cy="41" r="1" fill="#FFF" opacity="0.6" />
      {/* Nose */}
      <ellipse cx="50" cy="50" rx="4" ry="3" fill="#3A2010" />
      <ellipse cx="49" cy="49" rx="1.5" ry="1" fill="#FFF" opacity="0.3" />
      {/* Mouth */}
      <path d="M47,53 Q50,56 53,53" stroke="#C4956A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      {/* Blush */}
      <ellipse cx="34" cy="50" rx="4" ry="2.5" fill="#FBC5C5" opacity="0.4" />
      <ellipse cx="66" cy="50" rx="4" ry="2.5" fill="#FBC5C5" opacity="0.4" />
      {/* Bow */}
      <path d="M44,62 L50,65 L56,62 L56,68 L50,65 L44,68 Z" fill="#FBC5C5" stroke="#D5A6A6" strokeWidth="1" />
      <circle cx="50" cy="65" r="1.5" fill="#FFF" />
    </svg>
  </motion.div>
);

// ── Cherry Blossom Flower ──
export const FlowerSticker = ({ className = "w-10 h-10", style }: StickerProps) => (
  <motion.div
    whileHover={{ rotate: 15, scale: 1.1 }}
    className={`inline-block select-none pointer-events-auto ${className}`}
    style={style}
  >
    <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <circle cx="25" cy="14" r="9" fill="#FBC5C5" opacity="0.85" />
      <circle cx="14" cy="22" r="9" fill="#FCEEEF" opacity="0.9" />
      <circle cx="36" cy="22" r="9" fill="#FBC5C5" opacity="0.85" />
      <circle cx="18" cy="34" r="9" fill="#FCEEEF" opacity="0.9" />
      <circle cx="32" cy="34" r="9" fill="#FBC5C5" opacity="0.85" />
      <circle cx="25" cy="25" r="6" fill="#FFF5E1" />
      <circle cx="25" cy="25" r="3" fill="#F5D4A0" opacity="0.6" />
    </svg>
  </motion.div>
);

// ── Heart Sticker ──
export const HeartSticker = ({ className = "w-8 h-8", color = "#FBC5C5", style }: StickerProps & { color?: string }) => (
  <motion.div
    whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
    className={`inline-block select-none pointer-events-auto ${className}`}
    style={style}
  >
    <svg viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_1px_3px_rgba(213,166,166,0.3)]">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  </motion.div>
);

// ── Envelope Sticker ──
export const EnvelopeSticker = ({ className = "w-14 h-14", style }: StickerProps) => (
  <motion.div
    whileHover={{ y: -3, rotate: -3 }}
    className={`inline-block select-none pointer-events-auto ${className}`}
    style={style}
  >
    <svg viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_2px_5px_rgba(44,37,35,0.06)]">
      <rect width="56" height="38" rx="4" x="2" y="8" fill="#F5EFEB" stroke="#D5A6A6" strokeWidth="1.5" />
      <path d="M3,9 L30,28 L57,9" stroke="#D5A6A6" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M30,24 C29,22 27,22 27,24 C27,26 30,28 30,28 C30,28 33,26 33,24 C33,22 31,22 30,24 Z" fill="#FBC5C5" />
    </svg>
  </motion.div>
);

// ── Sparkle (4-point star) ──
export const SparkleSticker = ({ className = "w-5 h-5", delay = 0, style }: StickerProps & { delay?: number }) => (
  <motion.div
    animate={{
      scale: [0.6, 1.2, 0.6],
      rotate: [0, 90, 180],
      opacity: [0.3, 1, 0.3],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
    className={`inline-block pointer-events-none select-none ${className}`}
    style={style}
  >
    <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-full h-full">
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
    </svg>
  </motion.div>
);

// ── Star ──
export const StarSticker = ({ className = "w-4 h-4", delay = 0, style }: StickerProps & { delay?: number }) => (
  <motion.div
    animate={{
      scale: [0.7, 1, 0.7],
      opacity: [0.4, 0.9, 0.4],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
    className={`inline-block pointer-events-none select-none ${className}`}
    style={style}
  >
    <svg viewBox="0 0 24 24" fill="#F5D4A0" className="w-full h-full drop-shadow-[0_0_4px_rgba(245,212,160,0.4)]">
      <path d="M12 2L14.9 8.6L22 9.2L16.8 13.8L18.2 21L12 17.3L5.8 21L7.2 13.8L2 9.2L9.1 8.6Z" />
    </svg>
  </motion.div>
);

// ── Music Note ──
export const MusicNoteSticker = ({ className = "w-5 h-5", style }: StickerProps) => (
  <motion.div
    className={`inline-block pointer-events-none select-none text-[#FBC5C5] ${className}`}
    style={style}
  >
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  </motion.div>
);

// ── Floating Heart Particle ──
export const FloatingHeart = ({ delay = 0, x = 0, size = "w-4 h-4" }: { delay?: number; x?: number; size?: string }) => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ y: 0, x, opacity: 0, scale: 0.5 }}
      animate={{
        y: -120,
        x: x + (Math.random() - 0.5) * 60,
        opacity: [0, 0.8, 0.6, 0],
        scale: [0.5, 1, 0.8],
        rotate: [0, 10, -10, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        delay,
        ease: "easeOut",
      }}
      className={`absolute pointer-events-none ${size}`}
    >
      <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-full h-full opacity-60">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </motion.div>
  );
};
