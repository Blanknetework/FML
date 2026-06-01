"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EnvelopeSticker, PuppySticker, SparkleSticker } from "./StickerSystem";

export const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      let year = now.getFullYear();
      let month = now.getMonth(); // 0-indexed
      
      // Target day is the 31st of the month (or the last day of the month if it has fewer days)
      const getTargetDate = (y: number, m: number) => {
        const lastDay = new Date(y, m + 1, 0).getDate();
        const targetDay = Math.min(31, lastDay);
        return new Date(y, m, targetDay, 0, 0, 0);
      };

      let targetDate = getTargetDate(year, month);
      
      // If we have already passed the target date of this month, count down to the target date of the next month
      if (now > targetDate) {
        month += 1;
        if (month > 11) {
          month = 0;
          year += 1;
        }
        targetDate = getTargetDate(year, month);
      }
      
      const difference = targetDate.getTime() - now.getTime();
      
      if (difference > 0) {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const m = Math.floor((difference / 1000 / 60) % 60);
        const s = Math.floor((difference / 1000) % 60);
        
        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <section 
      id="countdown" 
      className="py-24 px-6 md:px-16 lg:px-24 bg-[#FCEEEF]/25 border-y border-[#FBC5C5]/10 relative overflow-hidden flex items-center justify-center"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#FBC5C5_1px,transparent_1px)] [background-size:16px_16px]" />
      
      {/* Scattered stickers */}
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [12, 8, 12] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-8 left-8 hidden sm:block"
      >
        <EnvelopeSticker className="w-14 h-14" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -4, 0], rotate: [-10, -6, -10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-8 right-12 hidden sm:block"
      >
        <PuppySticker className="w-18 h-18" />
      </motion.div>

      <SparkleSticker className="absolute top-1/4 right-[25%] w-5 h-5" delay={0.3} />
      <SparkleSticker className="absolute bottom-1/4 left-[20%] w-4 h-4" delay={0.9} />

      <div className="max-w-5xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        <div className="text-center lg:text-left space-y-4 max-w-md">
          <span className="text-[10px] font-semibold tracking-[0.25em] text-[#D5A6A6] uppercase">
            Milestone Countdown
          </span>
          <h2 className="font-serif-romantic text-4xl md:text-5xl font-medium text-[#2C2523] leading-tight">
            Our next monthsary in ♡
          </h2>
          <p className="text-xs text-[#D5A6A6] font-medium max-w-xs mx-auto lg:mx-0 leading-relaxed">
            Every single second counts. Looking forward to celebrating another beautiful month of our love.
          </p>
        </div>

        {/* Ticking countdown digits */}
        <div className="flex gap-3 sm:gap-6 justify-center items-center">
          {timeUnits.map((unit, idx) => (
            <div 
              key={idx} 
              className="bg-white/80 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-[#F5EFEB] shadow-card text-center min-w-[75px] sm:min-w-[100px] flex flex-col justify-center relative overflow-hidden group hover:shadow-soft transition-all duration-300"
            >
              {/* Card top-glow line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#FBC5C5]/45 to-transparent" />
              
              <div className="h-10 sm:h-12 overflow-hidden flex items-center justify-center">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={unit.value}
                    initial={{ y: 25, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -25, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                    className="font-serif-romantic text-3xl sm:text-4xl font-semibold text-[#2C2523] block"
                  >
                    {unit.value < 10 ? `0${unit.value}` : unit.value}
                  </motion.span>
                </AnimatePresence>
              </div>

              <span className="text-[9px] font-bold tracking-[0.2em] text-[#D5A6A6] mt-2 block">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
