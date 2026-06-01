"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const GlobalPetals = () => {
  const [mounted, setMounted] = useState(false);
  const [petals, setPetals] = useState<{
    id: number;
    left: string;
    delay: number;
    duration: number;
    scale: number;
    xOffset: number;
    rotateStart: number;
    rotateEnd: number;
  }[]>([]);

  useEffect(() => {
    setMounted(true);
    const generated = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 15,
      duration: 12 + Math.random() * 10,
      scale: 0.6 + Math.random() * 0.8,
      xOffset: (Math.random() - 0.5) * 120,
      rotateStart: Math.random() * 360,
      rotateEnd: Math.random() * 360 + 360,
    }));
    setPetals(generated);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[9999]">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: -100,
            opacity: 0,
            scale: petal.scale,
            rotate: petal.rotateStart,
            x: 0
          }}
          animate={{
            y: "105vh",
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
          className="absolute text-rose-300/80 select-none text-xl pointer-events-none"
        >
          🌸
        </motion.div>
      ))}
    </div>
  );
};
