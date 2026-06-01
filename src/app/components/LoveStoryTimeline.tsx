"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeartSticker, SparkleSticker } from "./StickerSystem";

export const LoveStoryTimeline = () => {
  const milestones = [
    {
      title: "First Meeting",
      date: "12 Mar 2025",
      desc: "The moment our eyes met for the very first time.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#FBC5C5" />
        </svg>
      ),
    },
    {
      title: "First Chat",
      date: "14 Mar 2025",
      desc: "Our first chat that turned into endless talks.",
      icon: (
        <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-5 h-5">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
        </svg>
      ),
    },
    {
      title: "First Date",
      date: "30 Mar 2025",
      desc: "The day I knew you were someone special.",
      icon: (
        <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-5 h-5">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z" />
        </svg>
      ),
    },
    {
      title: "Unforgettable Moments",
      date: "",
      desc: "All the little memories, laughter and silly things.",
      icon: (
        <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-5 h-5">
          <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
        </svg>
      ),
    },
    {
      title: "Monthsary Milestones",
      date: "",
      desc: "Every month with you is my favorite one.",
      icon: (
        <svg viewBox="0 0 24 24" fill="#FBC5C5" className="w-5 h-5">
          <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.11-.89-2-2-2z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="our-story"
      className="py-20 px-6 md:px-16 lg:px-24 bg-white/40 border-y border-[#F5EFEB] relative overflow-hidden"
    >
      {/* Floating heart above timeline */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 left-1/2 -translate-x-1/2"
      >
        <HeartSticker className="w-6 h-6" color="#FBC5C5" />
      </motion.div>

      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D5A6A6] uppercase">
              Our Story
            </span>
            <h2 className="font-serif-romantic text-4xl md:text-5xl font-medium text-[#2C2523] mt-2 leading-tight">
              A timeline
              <br />
              of us
            </h2>
            <p className="text-sm text-[#D5A6A6]/80 mt-3 max-w-sm leading-relaxed">
              The little moments that made our love so beautiful.
            </p>
          </div>
          <button className="text-sm font-medium text-[#D5A6A6] hover:text-[#FBC5C5] transition-colors flex items-center gap-1.5 group">
            Explore Our Story{" "}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        {/* Timeline */}
        <div className="relative pt-6 pb-4">
          {/* Horizontal connecting line */}
          <div className="absolute top-[30px] left-0 w-full h-[2px] bg-[#FCEEEF] z-0" />

          {/* Tiny decorative sparkles on the line */}
          <SparkleSticker className="absolute top-[22px] left-[20%] w-4 h-4" delay={0.5} />
          <SparkleSticker className="absolute top-[22px] left-[50%] w-3 h-3" delay={1.5} />

          <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="min-w-[200px] md:min-w-[220px] flex-1 snap-start relative z-10 flex flex-col items-center text-center group"
              >
                {/* Icon node */}
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#FBC5C5]/50 shadow-soft flex items-center justify-center group-hover:scale-110 group-hover:border-[#FBC5C5] transition-all duration-300 mb-5">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="font-serif-romantic text-base font-semibold text-[#2C2523] group-hover:text-[#D5A6A6] transition-colors">
                  {item.title}
                </h3>

                {/* Date */}
                {item.date && (
                  <span className="text-[10px] font-semibold tracking-[0.15em] text-[#D5A6A6] uppercase mt-1">
                    {item.date}
                  </span>
                )}

                {/* Description */}
                <p className="text-[11px] text-[#2C2523]/60 mt-2 px-2 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
