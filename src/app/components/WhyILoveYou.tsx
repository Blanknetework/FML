"use client";

import React from "react";
import { motion } from "framer-motion";
import { BunnySticker, PuppySticker, HeartSticker } from "./StickerSystem";

export const WhyILoveYou = () => {
  const reasons = [
    {
      id: "01",
      text: "You make me a better person",
      icon: (
        <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-7 h-7">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
    },
    {
      id: "02",
      text: "You understand me perfectly",
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-7 h-7">
          <rect x="14" y="5" width="10" height="24" rx="5" fill="#E6C29E" stroke="#C4956A" strokeWidth="1.5" />
          <rect x="36" y="5" width="10" height="24" rx="5" fill="#E6C29E" stroke="#C4956A" strokeWidth="1.5" />
          <circle cx="30" cy="36" r="18" fill="#E6C29E" stroke="#C4956A" strokeWidth="1.5" />
          <circle cx="24" cy="33" r="2" fill="#3A2010" />
          <circle cx="36" cy="33" r="2" fill="#3A2010" />
          <path d="M27,40 Q30,43 33,40" stroke="#C4956A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>
      ),
    },
    {
      id: "03",
      text: "You bring out my best",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" fill="#FBC5C5" />
          <path d="M18 4L19 7L22 8L19 9L18 12L17 9L14 8L17 7Z" fill="#D5A6A6" opacity="0.5" />
        </svg>
      ),
    },
    {
      id: "04",
      text: "You're my peace and happiness",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.71C10.43 19 14 19 16.5 17.5c2.5-1.5 3.5-4 3.5-6.5C20 9.5 19 8 17 8z" fill="#95C5A0" />
          <path d="M12.71 2.29L11.3 3.71 16.58 9H4V11h12.58l-5.29 5.29 1.41 1.41 7.71-7.71-7.7-7.7z" fill="#95C5A0" opacity="0.5" />
        </svg>
      ),
    },
    {
      id: "05",
      text: "I love your heart, your soul, your everything",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FBC5C5" />
          <path d="M12 17l-1-1C7.6 13.2 6 11.5 6 9.5 6 8 7.3 6.8 8.8 6.8c.8 0 1.6.4 2.1 1L12 9l1.1-1.2c.5-.6 1.3-1 2.1-1C16.7 6.8 18 8 18 9.5c0 2-1.6 3.7-5 6.5l-1 1z" fill="#D5A6A6" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="gallery"
      className="py-20 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between mb-14 gap-6">
        <div className="flex-1">
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D5A6A6] uppercase">
            Why I Love You
          </span>
          <h2 className="font-serif-romantic text-3xl md:text-4xl lg:text-5xl font-medium text-[#2C2523] mt-2 leading-tight max-w-md">
            A few reasons why you mean the world to me ♡
          </h2>

          {/* Decorative bunny sticker */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4"
          >
            <BunnySticker className="w-16 h-16" />
          </motion.div>
        </div>

        {/* Puppy sticker on the right */}
        <motion.div
          animate={{ y: [0, -5, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block"
        >
          <PuppySticker className="w-20 h-20" />
        </motion.div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
        {reasons.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-white p-5 rounded-2xl border border-[#F5EFEB] shadow-card flex flex-col items-center text-center gap-3 relative overflow-hidden hover:shadow-soft transition-all duration-300 cursor-pointer"
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-xl bg-[#FCEEEF]/60 flex items-center justify-center">
              {reason.icon}
            </div>

            {/* Text */}
            <p className="text-xs font-medium text-[#2C2523] leading-relaxed px-1">
              {reason.text}
            </p>

            {/* Number */}
            <span className="text-[10px] font-semibold text-[#D5A6A6] border-t border-[#F5EFEB] w-full pt-2 mt-auto">
              {reason.id}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Dot indicators (decorative) */}
      <div className="flex justify-center gap-2 mt-8">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === 0 ? "bg-[#D5A6A6]" : "bg-[#F5EFEB]"
            }`}
          />
        ))}
      </div>
    </section>
  );
};
