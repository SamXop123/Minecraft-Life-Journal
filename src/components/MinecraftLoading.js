"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MINECRAFT_SPLASH_QUOTES = [
  "Mining for diamonds at Y = -58...",
  "Generating terrain chunks & biomes...",
  "Waking up sleepy villagers in town...",
  "Brewing potions of swiftness...",
  "Reading compass coordinates...",
  "Polishing redstone repeaters & circuits...",
  "Taming wild wolves with spare bones...",
  "Syncing your adventure journal memories...",
  "Smelting ancient debris in the blast furnace...",
  "Checking F2 screenshot logs...",
  "Avoiding lurking Creepers in the dark...",
  "Enchanting journal with Mending I...",
  "Feeding golden carrots to pet horses...",
  "Organizing double chests with hoppers...",
  "Lighting up pathways with soul lanterns...",
  "Trading emeralds for enchanted books...",
  "Crafting a diamond pickaxe with Efficiency V...",
  "Reticulating voxel splines...",
];

/**
 * Authentic 3D Isometric Pixel-Art Minecraft Grass Block
 * 80x88 SVG with 2:1 isometric projection, authentic textures & pixel overhangs
 */
function IsometricGrassBlock() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Sparkles floating off the block */}
      <motion.div
        className="absolute -top-3 -left-3 w-1.5 h-1.5 bg-emerald-400"
        style={{ imageRendering: "pixelated", boxShadow: "0 0 6px #34d399" }}
        animate={{
          y: [-2, -18, -2],
          x: [0, -6, 0],
          opacity: [0, 1, 0],
          scale: [0.6, 1.2, 0.6],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -top-4 right-1 w-1.5 h-1.5 bg-amber-400"
        style={{ imageRendering: "pixelated", boxShadow: "0 0 6px #fbbf24" }}
        animate={{
          y: [-2, -22, -2],
          x: [0, 8, 0],
          opacity: [0, 1, 0],
          scale: [0.6, 1.3, 0.6],
        }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
      />
      <motion.div
        className="absolute top-2 -right-4 w-1.5 h-1.5 bg-green-300"
        style={{ imageRendering: "pixelated", boxShadow: "0 0 6px #86efac" }}
        animate={{
          y: [0, -16, 0],
          x: [0, 5, 0],
          opacity: [0, 0.9, 0],
          scale: [0.5, 1.1, 0.5],
        }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />

      {/* Bouncing 3D Isometric Cube */}
      <motion.div
        animate={{
          y: [-16, 0, -16],
          scaleX: [1, 1.06, 1],
          scaleY: [1, 0.93, 1],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          width="82"
          height="90"
          viewBox="0 0 82 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ imageRendering: "pixelated" }}
        >
          {/* ══════════ LEFT FACE (Dirt + Grass Overhang) ══════════ */}
          {/* Base dirt */}
          <polygon points="5,26 41,45 41,83 5,64" fill="#866043" />
          {/* Dark dirt texture patches */}
          <polygon points="12,38 20,42 20,50 12,46" fill="#573d26" />
          <polygon points="26,45 34,49 34,57 26,53" fill="#573d26" />
          <polygon points="8,54 16,58 16,66 8,62" fill="#573d26" />
          <polygon points="22,62 30,66 30,74 22,70" fill="#573d26" />
          <polygon points="16,42 22,45 22,49 16,46" fill="#422c1b" />
          <polygon points="28,52 34,55 34,60 28,57" fill="#422c1b" />
          {/* Light dirt pebbles */}
          <polygon points="18,48 24,51 24,54 18,51" fill="#9c7453" />
          <polygon points="6,50 10,52 10,55 6,53" fill="#9c7453" />
          <polygon points="32,64 38,67 38,71 32,68" fill="#9c7453" />
          {/* Grass top band on left */}
          <polygon points="5,26 41,45 41,53 5,34" fill="#4d7828" />
          {/* Grass jagged overhang drips */}
          <polygon points="8,32 14,35 14,42 8,39" fill="#5c8e32" />
          <polygon points="14,35 20,38 20,45 14,42" fill="#4d7828" />
          <polygon points="20,38 26,41 26,40 20,37" fill="#5c8e32" />
          <polygon points="26,41 33,45 33,49 26,45" fill="#4d7828" />
          <polygon points="33,45 39,48 39,52 33,49" fill="#3c5e20" />
          {/* Dark shadow under grass drips */}
          <polygon points="8,39 14,42 14,44 8,41" fill="#3c2a1a" />
          <polygon points="14,42 20,45 20,47 14,44" fill="#3c2a1a" />
          <polygon points="26,45 33,49 33,51 26,47" fill="#3c2a1a" />

          {/* ══════════ RIGHT FACE (Shaded Dirt + Shaded Grass) ══════════ */}
          {/* Base shaded dirt */}
          <polygon points="41,45 77,26 77,64 41,83" fill="#694b34" />
          {/* Darker shaded dirt patches */}
          <polygon points="47,49 55,45 55,53 47,57" fill="#432e1f" />
          <polygon points="61,42 69,38 69,46 61,50" fill="#432e1f" />
          <polygon points="51,66 59,62 59,70 51,74" fill="#432e1f" />
          <polygon points="65,58 73,54 73,62 65,66" fill="#432e1f" />
          <polygon points="53,55 59,52 59,57 53,60" fill="#311f14" />
          {/* Light pebbles on right */}
          <polygon points="45,62 49,60 49,63 45,65" fill="#7d5c41" />
          <polygon points="59,50 63,48 63,51 59,53" fill="#7d5c41" />
          <polygon points="69,60 74,57 74,60 69,63" fill="#7d5c41" />
          {/* Grass top band on right (shaded) */}
          <polygon points="41,45 77,26 77,34 41,53" fill="#3d6020" />
          {/* Grass jagged overhang drips on right */}
          <polygon points="43,47 49,44 49,51 43,54" fill="#456c24" />
          <polygon points="49,44 56,40 56,47 49,51" fill="#3d6020" />
          <polygon points="56,40 62,37 62,42 56,45" fill="#456c24" />
          <polygon points="62,37 70,33 70,41 62,45" fill="#35531b" />
          <polygon points="70,33 75,30 75,36 70,39" fill="#2d4517" />
          {/* Dark shadow under right grass drips */}
          <polygon points="43,54 49,51 49,53 43,56" fill="#26170d" />
          <polygon points="49,51 56,47 56,49 49,53" fill="#26170d" />
          <polygon points="62,45 70,41 70,43 62,47" fill="#26170d" />

          {/* ══════════ TOP FACE (Lush Grass) ══════════ */}
          {/* Base grass top rhombus */}
          <polygon points="41,7 77,26 41,45 5,26" fill="#5c8e32" />
          {/* Pixel highlights & checkered variation */}
          <polygon points="41,12 50,17 41,21 32,17" fill="#719e3b" />
          <polygon points="23,21 32,26 23,30 14,26" fill="#719e3b" />
          <polygon points="59,21 68,26 59,30 50,26" fill="#719e3b" />
          <polygon points="41,31 50,35 41,40 32,35" fill="#719e3b" />
          {/* Darker green grass accents */}
          <polygon points="32,17 41,21 32,26 23,21" fill="#4d7828" />
          <polygon points="50,26 59,30 50,35 41,31" fill="#4d7828" />
          <polygon points="50,17 59,21 50,26 41,21" fill="#4d7828" />
          <polygon points="23,26 32,31 23,35 14,31" fill="#4d7828" />
          {/* Ultra-light green specks */}
          <polygon points="41,7 45,9 41,11 37,9" fill="#88b548" />
          <polygon points="55,19 59,21 55,23 51,21" fill="#88b548" />
          <polygon points="27,19 31,21 27,23 23,21" fill="#88b548" />
          <polygon points="41,25 45,27 41,29 37,27" fill="#88b548" />

          {/* ══════════ 3D OUTLINE / CORNER BEVELS ══════════ */}
          {/* Top highlight ridge */}
          <polyline points="5,26 41,7 77,26" stroke="#9ad154" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
          {/* Center vertical ridge */}
          <line x1="41" y1="45" x2="41" y2="83" stroke="#9c7453" strokeWidth="1" opacity="0.4" />
        </svg>
      </motion.div>

      {/* Dynamic Ground Shadow */}
      <motion.div
        className="w-16 h-3 rounded-[50%]"
        style={{
          background: "radial-gradient(ellipse, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 70%)",
        }}
        animate={{
          scale: [0.75, 1.25, 0.75],
          opacity: [0.25, 0.7, 0.25],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

/**
 * Authentic Minecraft Experience (XP) Loading Bar
 */
function MinecraftXPBar({ progress = 1 }) {
  const displayPercent = Math.min(100, Math.max(1, Math.round(progress)));

  return (
    <div className="flex flex-col items-center gap-1.5 w-full max-w-xs sm:max-w-sm">
      {/* Level Percentage with classic glowing green outline */}
      <div className="flex items-center gap-2">
        <span
          className="text-xs sm:text-sm font-bold tracking-widest uppercase text-emerald-400 select-none"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "1.4rem",
            textShadow:
              "1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 0 0 10px rgba(52,211,153,0.85)",
          }}
        >
          LEVEL {displayPercent}%
        </span>
      </div>

      {/* The Iconic Segmented Experience Bar */}
      <div
        className="relative w-full h-3.5 bg-[#101010] rounded-none overflow-hidden"
        style={{
          border: "2px solid #000000",
          boxShadow: "inset 0 1px 2px rgba(0,0,0,0.95), 0 2px 8px rgba(0,0,0,0.6)",
        }}
      >
        {/* Repeating tick marks (18 segments like vanilla Minecraft) */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0, transparent 15px, rgba(0,0,0,0.9) 15px, rgba(0,0,0,0.9) 17px)",
          }}
        />

        {/* Animated Green XP Fill */}
        <motion.div
          className="h-full relative overflow-hidden"
          style={{
            backgroundColor: "#55ff55",
            backgroundImage: "linear-gradient(180deg, #99ff33 0%, #55ff55 50%, #22aa22 100%)",
            boxShadow: "0 0 12px rgba(128,255,0,0.8)",
          }}
          initial={{ width: "1%" }}
          animate={{ width: `${displayPercent}%` }}
          transition={{ duration: 0.08, ease: "easeOut" }}
        >
          {/* Animated Sheen Sweep */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.75) 50%, transparent 100%)",
              width: "40%",
            }}
            animate={{
              left: ["-40%", "140%"],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Hook that keeps the loader visible just long enough to animate to 100%
 * as soon as data fetching completes.
 */
export function useSmoothLoading(isLoading) {
  const [isDone, setIsDone] = useState(!isLoading);

  useEffect(() => {
    if (isLoading) return;
    const timer = setTimeout(() => setIsDone(true), 280);
    return () => clearTimeout(timer);
  }, [isLoading]);

  const showLoader = isLoading || !isDone;
  const isCompleting = !isLoading && !isDone;

  return { showLoader, isCompleting };
}

/**
 * MinecraftLoading — High-Quality, Thematic Minecraft Loading Screen for MLJ
 * 
 * @param {string} message - Primary title text (default: "GENERATING TERRAIN...")
 * @param {string} subtext - Optional fixed subtitle. If omitted, cycles authentic Minecraft splash quotes.
 * @param {boolean} isCompleting - When true, rapidly completes progress to 100%
 * @param {boolean} fullScreen - Whether to take full viewport height (default: true)
 * @param {string} className - Additional CSS classes
 */
export default function MinecraftLoading({
  message = "GENERATING TERRAIN...",
  subtext,
  isCompleting = false,
  fullScreen = true,
  className = "",
}) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [progress, setProgress] = useState(1);

  // Smoothly climb from 1% toward 94% while waiting, or zip to 100% when ready
  useEffect(() => {
    if (isCompleting) {
      const fastInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 100;
          const step = Math.max(5, (100 - prev) * 0.4);
          return Math.min(100, prev + step);
        });
      }, 16);
      return () => clearInterval(fastInterval);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 94) return prev;
        const step = Math.max(0.4, (94 - prev) * 0.06);
        return Math.min(94, prev + step);
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isCompleting]);

  // Cycle splash quotes smoothly every 2.4 seconds
  useEffect(() => {
    if (subtext) return;
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % MINECRAFT_SPLASH_QUOTES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [subtext]);

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden px-4 select-none ${
        fullScreen ? "min-h-[calc(100vh-4rem)] w-full" : "w-full py-12"
      } ${className}`}
      style={{
        backgroundColor: "#110b06",
        backgroundImage:
          "radial-gradient(ellipse at 50% 40%, rgba(65, 38, 18, 0.45) 0%, rgba(22, 13, 7, 0.92) 58%, #0d0704 100%)",
      }}
      aria-label="Loading content"
      role="status"
    >
      {/* Ambient warm lantern glow in the background */}
      <div
        className="absolute pointer-events-none w-72 h-72 rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(251,191,36,0.3) 0%, rgba(217,119,6,0.15) 50%, transparent 75%)",
          top: "35%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Floating subtle pixel particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400"
            style={{
              left: `${12 + i * 11}%`,
              top: `${60 + (i % 4) * 8}%`,
              boxShadow: "0 0 4px rgba(251,191,36,0.5)",
            }}
            animate={{
              y: [-10, -70 - i * 8],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3 + i * 0.4,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.35,
            }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-lg w-full">
        {/* Isometric Bouncing Block */}
        <IsometricGrassBlock />

        {/* Primary Message Title */}
        <div className="flex items-center gap-2 text-center">
          <motion.h2
            className="font-bold tracking-wider text-amber-200"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "1.85rem",
              textShadow: "2px 2px 0 #2b180a, 0 0 16px rgba(251,191,36,0.45)",
              letterSpacing: "0.08em",
            }}
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            {message}
          </motion.h2>
        </div>

        {/* Authentic XP Progress Bar */}
        <MinecraftXPBar progress={progress} />

        {/* Cycling Nostalgic Minecraft Quote or custom subtext */}
        <div className="h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={subtext ? "fixed" : quoteIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
              className="text-amber-100/65 text-center text-xs sm:text-sm font-mono tracking-wide"
              style={{
                textShadow: "0 1px 4px rgba(0,0,0,0.9)",
              }}
            >
              {subtext || MINECRAFT_SPLASH_QUOTES[quoteIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
