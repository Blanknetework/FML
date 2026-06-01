"use client";

import React from "react";
import {
  Header, HeroSection, LoveStoryTimeline, MemoryGallery,
  LoveLetterSection, WhyILoveYou, MusicPlayer, CountdownSection,
  ScrapbookSection, FinalSection, FloatingElements, GlobalPetals
} from "./components";

export default function Home() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-[#FAF8F5]">
      {/* Background Floating Sticker Elements */}
      <FloatingElements />
      <GlobalPetals />

      {/* Navigation and Music player */}
      <Header onSectionClick={scrollToSection} />

      {/* Main Content Sections */}
      <main className="flex-grow pt-8 relative z-10">
        <HeroSection
          onBeginClick={() => scrollToSection("memories")}
          onSongClick={() => scrollToSection("our-song")}
        />

        {/* <LoveStoryTimeline /> */}

        <MemoryGallery />

        <LoveLetterSection />

        <WhyILoveYou />

        <MusicPlayer />

        <CountdownSection />

        <ScrapbookSection />

        <FinalSection />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-[#D5A6A6] border-t border-[#F5EFEB] bg-white/40 relative z-10">
        <p className="font-serif-romantic italic">Made with love, forever and always. ♡</p>
        <p className="mt-2 text-[10px] opacity-75">© {new Date().getFullYear()} For My Love. All rights reserved.</p>
      </footer>
    </div>
  );
}

