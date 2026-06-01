"use client";

import React from "react";
import { motion } from "framer-motion";
import { BunnySticker, FlowerSticker, SparkleSticker } from "./StickerSystem";

export const MemoryGallery = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop",
      title: "Cozy café dates",
      date: "2025.11.02",
      angle: -2,
    },
    {
      url: "https://images.unsplash.com/photo-1507504038482-7621c224254a?q=80&w=600&auto=format&fit=crop",
      title: "Under the stars",
      date: "2025.12.24",
      angle: 2,
    },
    {
      url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=600&auto=format&fit=crop",
      title: "Hand in hand",
      date: "2026.01.18",
      angle: -1,
    },
    {
      url: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=600&auto=format&fit=crop",
      title: "Flowers from you",
      date: "2026.03.14",
      angle: 1.5,
    },
  ];

  return (
    <section
      id="memories"
      className="py-20 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Floating decorative stickers */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 left-8 z-10"
      >
        <BunnySticker className="w-20 h-20" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-16 right-16 z-10"
      >
        <FlowerSticker className="w-12 h-12" />
      </motion.div>

      <SparkleSticker className="absolute top-24 left-[40%] w-5 h-5" delay={0.5} />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div>
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D5A6A6] uppercase">
            Memories
          </span>
          <h2 className="font-serif-romantic text-4xl md:text-5xl font-medium text-[#2C2523] mt-2 leading-tight">
            Moments
            <br />
            I never want
            <br />
            to forget
          </h2>
        </div>
        <button className="px-5 py-2.5 rounded-full border border-[#F5EFEB] hover:bg-[#F5EFEB]/50 transition-all text-sm font-medium text-[#2C2523] flex items-center gap-2 shadow-soft">
          View Gallery <span>→</span>
        </button>
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.03, y: -6, rotate: img.angle * 0.5 }}
            style={{ rotate: img.angle }}
            className="bg-white p-3 pb-12 shadow-polaroid rounded-sm border border-[#F5EFEB]/60 relative group cursor-pointer"
          >
            {/* Washi tape */}
            <div className="washi-tape washi-tape-pink top-[-10px] left-[25%] w-[65px] h-[18px]" />

            {/* Photo */}
            <div className="w-full aspect-square rounded-sm overflow-hidden bg-[#F5EFEB] relative">
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#D5A6A6]/5 pointer-events-none group-hover:bg-transparent transition-colors duration-500" />
            </div>

            {/* Caption */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <span className="font-cursive-romantic text-base text-[#2C2523]/70">
                {img.title}
              </span>
              <span className="font-serif-romantic text-[9px] text-[#D5A6A6]">
                {img.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
