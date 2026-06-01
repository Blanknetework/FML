"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SparkleSticker } from "./StickerSystem";

export const FinalSection = () => {
  const [petals, setPetals] = React.useState<{
    id: number;
    left: string;
    delay: number;
    duration: number;
    scale: number;
    xOffset: number;
    rotateStart: number;
    rotateEnd: number;
  }[]>([]);

  React.useEffect(() => {
    const generated = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 12,
      duration: 10 + Math.random() * 8,
      scale: 0.6 + Math.random() * 0.8,
      xOffset: (Math.random() - 0.5) * 80,
      rotateStart: Math.random() * 360,
      rotateEnd: Math.random() * 360 + 360,
    }));
    setPetals(generated);
  }, []);

  return (
    <section
      id="final-message"
      className="py-36 px-6 bg-gradient-to-b from-[#FAF8F5] via-[#FCEEEF]/20 to-[#FAF8F5] relative overflow-hidden flex flex-col items-center justify-center text-center min-h-[75vh]"
    >
      {/* Floating petals animation overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{
              y: -50,
              opacity: 0,
              scale: petal.scale,
              rotate: petal.rotateStart,
              x: 0
            }}
            animate={{
              y: "110vh",
              x: petal.xOffset,
              opacity: [0, 0.7, 0.7, 0],
              rotate: petal.rotateEnd,
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              delay: petal.delay,
              ease: "linear",
            }}
            style={{ left: petal.left }}
            className="absolute text-rose-300 select-none text-lg pointer-events-none"
          >
            🌸
          </motion.div>
        ))}
      </div>

      {/* Decorative Sparkles */}
      <SparkleSticker className="absolute top-20 left-[18%] w-6 h-6 opacity-60" delay={0.1} />
      <SparkleSticker className="absolute bottom-24 right-[15%] w-7 h-7 opacity-75" delay={0.6} />
      <SparkleSticker className="absolute top-1/2 right-[20%] w-5 h-5 opacity-50" delay={1.2} />

      {/* Main Card Wrap */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="space-y-8 max-w-2xl relative z-10 p-8 sm:p-12 rounded-3xl bg-white/35 backdrop-blur-[6px] border border-[#F5EFEB]/50 shadow-soft"
      >
        <span className="text-[10px] font-bold tracking-[0.3em] text-[#D5A6A6] uppercase block">
          To My Precious Love
        </span>

        {/* Cinematic cursive reveal */}
        <h2 className="font-cursive-romantic text-6xl sm:text-7xl text-[#D5A6A6] transform -rotate-2 select-none drop-shadow-[0_2px_4px_rgba(251,197,197,0.2)]">
          I Love You ♡
        </h2>

        <p className="font-serif-romantic text-2xl sm:text-3xl text-[#2C2523] italic font-light px-4 leading-relaxed">
          “No matter where life takes us, <br />
          you will always be my favorite story.”
        </p>

        {/* Pulsing heart node */}
        <div className="pt-6 relative">
          <motion.div
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-10 h-10 rounded-full bg-[#FCEEEF] border border-[#FBC5C5]/30 flex items-center justify-center mx-auto shadow-soft"
          >
            <Heart className="w-5 h-5 text-[#FBC5C5] fill-current" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
