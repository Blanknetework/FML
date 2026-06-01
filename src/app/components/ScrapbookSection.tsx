"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Sparkles } from "lucide-react";
import { FlowerSticker, StarSticker, HeartSticker } from "./StickerSystem";

export const ScrapbookSection = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      left: {
        img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop",
        caption: "Where it all started...",
        date: "2025.10.14",
        doodle: "our special day ♡",
        tilt: -3,
      },
      right: {
        img: "https://images.unsplash.com/photo-1507504038482-7621c224254a?q=80&w=800&auto=format&fit=crop",
        caption: "Under the warm city lights",
        date: "2025.12.24",
        doodle: "you look so beautiful",
        tilt: 3,
      }
    },
    {
      left: {
        img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
        caption: "Warm cups & warm smiles",
        date: "2026.01.10",
        doodle: "our favorite cafe ☕",
        tilt: -2,
      },
      right: {
        img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop",
        caption: "Walking hand in hand",
        date: "2026.02.14",
        doodle: "holding you forever",
        tilt: 4,
      }
    },
    {
      left: {
        img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop",
        caption: "Surprise bouquet delivery",
        date: "2026.03.14",
        doodle: "smells like happiness 🌸",
        tilt: -4,
      },
      right: {
        img: "https://images.unsplash.com/photo-1494972308805-463bc619b34e?q=80&w=800&auto=format&fit=crop",
        caption: "Road trips & quiet songs",
        date: "2026.04.28",
        doodle: "adventures with you",
        tilt: 2,
      }
    }
  ];

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < pages.length - 1) setCurrentPage(currentPage + 1);
  };

  return (
    <section 
      id="scrapbook" 
      className="py-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Background decorations */}
      <FlowerSticker className="absolute top-10 left-10 w-12 h-12 opacity-60" />
      <StarSticker className="absolute bottom-10 left-1/4 w-5 h-5" delay={0.2} />
      <HeartSticker className="absolute top-1/3 right-12 w-8 h-8 opacity-75" />

      {/* Header controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 relative z-10">
        <div>
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D5A6A6] uppercase">
            Interactive Scrapbook
          </span>
          <h2 className="font-serif-romantic text-4xl md:text-5xl font-medium text-[#2C2523] mt-2 leading-tight">
            Pieces of our beautiful story
          </h2>
          <p className="text-xs text-[#D5A6A6] font-medium mt-2 max-w-xs leading-relaxed">
            Turn the pages to flip through some of our sweet, handwritten scrapbook pages.
          </p>
        </div>

        {/* Page turning controls */}
        <div className="flex gap-3">
          <button
            disabled={currentPage === 0}
            onClick={handlePrev}
            className="p-3 rounded-full border border-[#F5EFEB] bg-white/70 hover:bg-[#FCEEEF]/50 transition-colors shadow-soft text-[#2C2523] disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="flex items-center text-xs font-semibold text-[#D5A6A6] px-2 font-serif-romantic">
            PAGE {currentPage + 1} / {pages.length}
          </span>
          <button
            disabled={currentPage === pages.length - 1}
            onClick={handleNext}
            className="p-3 rounded-full border border-[#F5EFEB] bg-white/70 hover:bg-[#FCEEEF]/50 transition-colors shadow-soft text-[#2C2523] disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Realistic Scrapbook Model */}
      <div className="relative max-w-5xl mx-auto bg-[#F5EFEB] p-4 sm:p-7 rounded-[32px] shadow-polaroid border border-[#D5A6A6]/20 relative z-10">
        {/* Book cover shadow wrap */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/5 rounded-[32px] pointer-events-none z-30" />
        
        {/* Book Pages Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 bg-[#FAF8F5] rounded-2xl border border-[#D5A6A6]/20 relative overflow-hidden min-h-[460px] sm:min-h-[520px] shadow-inner">
          {/* Spirals divider (middle binder of the book) */}
          <div className="hidden md:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 flex-col justify-around py-6 z-40 pointer-events-none">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div key={idx} className="w-full flex items-center justify-center relative">
                {/* Spiral Ring Shadow holes */}
                <div className="absolute left-[-4px] w-2 h-2 rounded-full bg-black/10" />
                <div className="absolute right-[-4px] w-2 h-2 rounded-full bg-black/10" />
                {/* Spiral Metal Ring */}
                <div className="w-4 h-6 border-[2px] border-l-white/60 border-t-[#D5A6A6] border-r-[#D5A6A6]/80 border-b-[#C4956A] bg-gradient-to-r from-[#FAF8F5]/30 to-[#E6C29E]/20 rounded-full shadow-[2px_1px_3px_rgba(0,0,0,0.1)]" />
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 col-span-2 w-full h-full"
            >
              {/* Left Page */}
              <div className="p-6 sm:p-8 border-r border-[#F5EFEB] flex flex-col justify-between items-center text-center paper-texture relative min-h-[450px]">
                {/* Vintage Gingham Top Corner Tape */}
                <div className="absolute top-2 left-2 w-14 h-14 bg-[radial-gradient(#FBC5C5_1px,transparent_1px)] [background-size:6px_6px] opacity-15 border border-[#FBC5C5]/20 rounded-tl-lg pointer-events-none" />

                {/* Polaroid Photo */}
                <motion.div 
                  initial={{ rotate: pages[currentPage].left.tilt - 2 }}
                  animate={{ rotate: pages[currentPage].left.tilt }}
                  className="relative bg-white p-4 pb-14 shadow-polaroid rounded-[1px] border border-[#F5EFEB]/70 transform max-w-[250px] w-full mt-4 group hover:scale-[1.02] transition-transform duration-300"
                >
                  {/* Translucent washi tape at top */}
                  <div className="washi-tape washi-tape-pink top-[-10px] left-[30%] w-20 h-6 rotate-[-2deg] opacity-95" />
                  
                  <div className="w-full aspect-[4/5] rounded-[1px] overflow-hidden bg-[#FAF8F5] relative shadow-inner">
                    <img 
                      src={pages[currentPage].left.img} 
                      alt={pages[currentPage].left.caption} 
                      className="w-full h-full object-cover filter brightness-[1.02] contrast-[0.98]"
                    />
                    <div className="absolute inset-0 bg-[#D5A6A6]/5 pointer-events-none" />
                  </div>
                  
                  <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center">
                    <span className="font-cursive-romantic text-base text-[#2C2523]/80 leading-none">
                      {pages[currentPage].left.caption}
                    </span>
                    <span className="font-serif-romantic text-[9px] text-[#D5A6A6] tracking-wider leading-none">
                      {pages[currentPage].left.date}
                    </span>
                  </div>
                </motion.div>

                {/* Handwritten sweet thought / doodle */}
                <div className="mt-8 mb-4 max-w-xs relative">
                  <span className="font-cursive-romantic text-2xl text-[#D5A6A6] transform -rotate-2 inline-block">
                    {pages[currentPage].left.doodle}
                  </span>
                  <div className="absolute -top-1 -right-4 pointer-events-none">
                    <Heart className="w-3.5 h-3.5 text-[#FBC5C5]/60 fill-current" />
                  </div>
                </div>
              </div>

              {/* Right Page */}
              <div className="p-6 sm:p-8 flex flex-col justify-between items-center text-center paper-texture relative min-h-[450px]">
                {/* Vintage Gingham Top Corner Tape */}
                <div className="absolute top-2 right-2 w-14 h-14 bg-[radial-gradient(#FBC5C5_1px,transparent_1px)] [background-size:6px_6px] opacity-15 border border-[#FBC5C5]/20 rounded-tr-lg pointer-events-none" />

                {/* Polaroid Photo */}
                <motion.div 
                  initial={{ rotate: pages[currentPage].right.tilt + 2 }}
                  animate={{ rotate: pages[currentPage].right.tilt }}
                  className="relative bg-white p-4 pb-14 shadow-polaroid rounded-[1px] border border-[#F5EFEB]/70 transform max-w-[250px] w-full mt-4 group hover:scale-[1.02] transition-transform duration-300"
                >
                  {/* Translucent washi tape at top */}
                  <div className="washi-tape top-[-10px] left-[32%] w-20 h-6 rotate-[3deg] opacity-95" />
                  
                  <div className="w-full aspect-[4/5] rounded-[1px] overflow-hidden bg-[#FAF8F5] relative shadow-inner">
                    <img 
                      src={pages[currentPage].right.img} 
                      alt={pages[currentPage].right.caption} 
                      className="w-full h-full object-cover filter brightness-[1.02] contrast-[0.98]"
                    />
                    <div className="absolute inset-0 bg-[#D5A6A6]/5 pointer-events-none" />
                  </div>
                  
                  <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center">
                    <span className="font-cursive-romantic text-base text-[#2C2523]/80 leading-none">
                      {pages[currentPage].right.caption}
                    </span>
                    <span className="font-serif-romantic text-[9px] text-[#D5A6A6] tracking-wider leading-none">
                      {pages[currentPage].right.date}
                    </span>
                  </div>
                </motion.div>

                {/* Handwritten sweet thought / doodle */}
                <div className="mt-8 mb-4 max-w-xs relative">
                  <span className="font-cursive-romantic text-2xl text-[#D5A6A6] transform rotate-3 inline-block">
                    {pages[currentPage].right.doodle}
                  </span>
                  <div className="absolute -top-2 -left-4 pointer-events-none">
                    <Sparkles className="w-3.5 h-3.5 text-[#FBC5C5]/60 fill-current" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
