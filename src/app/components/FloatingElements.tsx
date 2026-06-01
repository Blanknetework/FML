"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SparkleSticker, HeartSticker } from "./StickerSystem";

export const FloatingElements = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Let's create a sparse set of slow, aesthetic background elements
  const elements = [
    { id: 1, type: "heart", left: "5%", top: "15%", size: "w-4 h-4", delay: 0 },
    { id: 2, type: "sparkle", left: "85%", top: "25%", size: "w-6 h-6", delay: 1.5 },
    { id: 3, type: "sparkle", left: "10%", top: "45%", size: "w-5 h-5", delay: 0.8 },
    { id: 4, type: "heart", left: "90%", top: "60%", size: "w-5 h-5", delay: 2.2 },
    { id: 5, type: "sparkle", left: "8%", top: "75%", size: "w-4 h-4", delay: 1.1 },
    { id: 6, type: "heart", left: "82%", top: "85%", size: "w-4 h-4", delay: 3.5 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => {
        const isHeart = el.type === "heart";
        return (
          <motion.div
            key={el.id}
            style={{ left: el.left, top: el.top }}
            animate={{
              y: [0, -15, 0],
              x: [0, 5, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 8 + el.id,
              repeat: Infinity,
              delay: el.delay,
              ease: "easeInOut",
            }}
            className={`absolute pointer-events-none opacity-20 ${el.size}`}
          >
            {isHeart ? (
              <HeartSticker className="w-full h-full" color="#FBC5C5" />
            ) : (
              <SparkleSticker className="w-full h-full" delay={el.delay} />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
