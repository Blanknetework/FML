"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartSticker } from "./StickerSystem";

export const Header = ({ onSectionClick }: { onSectionClick: (id: string) => void }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    // { label: "Our Story", id: "our-story" },
    { label: "Memories", id: "memories" },
    { label: "Love Letter", id: "love-letter" },
    { label: "Gallery", id: "gallery" },
    { label: "Scrapbook", id: "scrapbook" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-4 flex items-center justify-between bg-[#FAF8F5]/85 backdrop-blur-lg border-b border-[#F5EFEB]/80">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onSectionClick("hero")}
        >
          <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-5 h-5 group-hover:scale-110 transition-transform">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span className="font-serif-romantic font-semibold text-lg tracking-wide text-[#2C2523]">
            For My Love
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#2C2523]/70">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionClick(item.id)}
              className="hover:text-[#D5A6A6] transition-colors duration-300 relative group py-1"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#FBC5C5] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Right side: Music icon + hamburger */}
        <div className="flex items-center gap-3">
          {/* Music icon */}
          <button
            onClick={() => onSectionClick("our-song")}
            className="p-2 rounded-full hover:bg-[#FCEEEF] transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="#2C2523" strokeWidth="2" className="w-4 h-4">
              <path d="M9 18V5l12-2v13" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full hover:bg-[#FCEEEF] transition-colors md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="#2C2523" strokeWidth="2" className="w-5 h-5">
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[60px] left-0 w-full bg-[#FAF8F5]/95 backdrop-blur-xl z-40 border-b border-[#F5EFEB] shadow-soft md:hidden"
          >
            <nav className="flex flex-col py-4 px-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onSectionClick(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className="py-3 text-left text-sm font-medium text-[#2C2523]/80 hover:text-[#D5A6A6] transition-colors border-b border-[#F5EFEB]/60 last:border-0"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
