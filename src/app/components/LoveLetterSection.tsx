"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EnvelopeSticker, FlowerSticker, HeartSticker, FloatingHeart } from "./StickerSystem";

export const LoveLetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="love-letter"
      className="py-24 px-6 md:px-16 lg:px-24 bg-[#FCEEEF]/20 border-y border-[#FBC5C5]/15 relative overflow-hidden"
    >
      {/* Floating hearts */}
      <FloatingHeart delay={0} x={100} size="w-3 h-3" />
      <FloatingHeart delay={2} x={300} size="w-4 h-4" />
      <FloatingHeart delay={4} x={500} size="w-3 h-3" />

      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Left column — text */}
        <div className="flex-1 space-y-5 relative">
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D5A6A6] uppercase">
            Love Letter
          </span>
          <h2 className="font-serif-romantic text-4xl md:text-5xl font-medium text-[#2C2523] leading-tight">
            A letter
            <br />
            from my heart
          </h2>
          <div className="w-12 h-[2px] bg-[#D5A6A6]/30" />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-6 py-2.5 rounded-full bg-white border border-[#FBC5C5]/30 text-[#2C2523] font-medium hover:bg-[#FCEEEF] transition-all text-sm flex items-center gap-2 shadow-soft"
          >
            {isOpen ? "Close Letter" : "Read Letter"}
            <span>→</span>
          </button>

          {/* Envelope sticker decoration */}
          <motion.div
            animate={{ y: [0, -5, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pt-4"
          >
            <EnvelopeSticker className="w-16 h-16" />
          </motion.div>
        </div>

        {/* Right column — Letter/Envelope */}
        <div className="flex-1 flex justify-center relative w-full max-w-[500px]">
          {/* Dried flower branch decoration */}
          <motion.div
            animate={{ rotate: [0, 2, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
          >
            <svg viewBox="0 0 120 60" className="w-32 h-16 opacity-60">
              <line x1="60" y1="55" x2="60" y2="10" stroke="#C4956A" strokeWidth="1.5" />
              <line x1="60" y1="35" x2="40" y2="15" stroke="#C4956A" strokeWidth="1" />
              <line x1="60" y1="25" x2="80" y2="10" stroke="#C4956A" strokeWidth="1" />
              <line x1="60" y1="40" x2="75" y2="25" stroke="#C4956A" strokeWidth="1" />
              <circle cx="40" cy="12" r="4" fill="#FBC5C5" opacity="0.7" />
              <circle cx="80" cy="8" r="3.5" fill="#FCEEEF" opacity="0.8" />
              <circle cx="75" cy="22" r="3" fill="#FBC5C5" opacity="0.6" />
              <circle cx="60" cy="8" r="3.5" fill="#FBC5C5" opacity="0.7" />
              <circle cx="50" cy="20" r="2.5" fill="#FCEEEF" opacity="0.7" />
            </svg>
          </motion.div>

          <div className="w-full relative">
            <AnimatePresence mode="wait">
              {!isOpen ? (
                /* Envelope View */
                <motion.div
                  key="envelope"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => setIsOpen(true)}
                  className="w-full bg-[#F5EFEB] rounded-xl border border-[#D5A6A6]/30 shadow-soft p-8 cursor-pointer relative overflow-hidden hover:shadow-md transition-shadow duration-500 min-h-[280px] flex flex-col justify-between"
                >
                  {/* Decorative corner */}
                  <div className="absolute top-3 left-5 w-5 h-10 border-2 border-[#D5A6A6]/40 rounded-full transform -rotate-12 bg-transparent" />

                  <div className="flex justify-between items-start">
                    <span className="font-serif-romantic text-xs text-[#D5A6A6]">
                      To: My Favorite Person
                    </span>
                    <HeartSticker className="w-5 h-5" color="#FBC5C5" />
                  </div>

                  <div className="text-center py-8">
                    <span className="font-cursive-romantic text-2xl text-[#2C2523]/40 italic">
                      Tap to Open
                    </span>
                  </div>

                  <div className="flex justify-end">
                    <span className="font-serif-romantic text-xs text-[#D5A6A6]">
                      With Love ♡
                    </span>
                  </div>
                </motion.div>
              ) : (
                /* Letter View */
                <motion.div
                  key="letter"
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full bg-[#FAF8F5] rounded-lg border border-[#D5A6A6]/25 shadow-polaroid p-8 paper-texture relative"
                >
                  {/* Decorative flower */}
                  <div className="absolute top-4 right-4 pointer-events-none">
                    <FlowerSticker className="w-10 h-10 opacity-60" />
                  </div>

                  <div className="space-y-4 text-left relative z-10">
                    <p className="font-cursive-romantic text-2xl text-[#D5A6A6]">
                      My Dearest,
                    </p>
                    <p className="font-dancing text-[15px] leading-[1.9] text-[#2C2523]/85">
                      From the moment you walked into my life,
                      everything changed. You&apos;re my safe place,
                      my happiness, my person. Thank you for
                      loving me in ways I never knew I needed.
                      Thank you for every little thing you do
                      that makes my world so beautiful.
                    </p>
                    <p className="font-dancing text-[15px] leading-[1.9] text-[#2C2523]/85">
                      I love you more than words can ever say.
                    </p>
                    <div className="pt-4 flex justify-between items-end border-t border-[#F5EFEB]">
                      <span className="font-serif-romantic text-xs text-[#D5A6A6]">
                        Forever yours,
                      </span>
                      <span className="font-cursive-romantic text-2xl text-[#2C2523]/80 transform -rotate-3 inline-block">
                        Your always ♡
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
