"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Compass, Home, Map } from "lucide-react";
import PixelParticles from "@/components/PixelParticles";
import { useSettings } from "@/context/SettingsContext";

const subscribeNoop = () => () => {};
const getHasToken = () => !!localStorage.getItem("accessToken");
const getServerHasToken = () => false;

const NIGHT_STARS = [
  { left: "6%", top: "10%", size: 3, duration: 3.1, delay: 0.2 },
  { left: "14%", top: "22%", size: 2, duration: 4.0, delay: 1.1 },
  { left: "21%", top: "8%", size: 3, duration: 2.8, delay: 0.6 },
  { left: "29%", top: "17%", size: 2, duration: 3.5, delay: 1.8 },
  { left: "37%", top: "6%", size: 4, duration: 4.2, delay: 0.4 },
  { left: "46%", top: "14%", size: 2, duration: 3.0, delay: 2.0 },
  { left: "55%", top: "9%", size: 3, duration: 3.8, delay: 0.9 },
  { left: "63%", top: "20%", size: 2, duration: 2.7, delay: 1.4 },
  { left: "71%", top: "7%", size: 3, duration: 3.6, delay: 0.3 },
  { left: "79%", top: "25%", size: 2, duration: 4.1, delay: 1.7 },
  { left: "89%", top: "28%", size: 3, duration: 3.3, delay: 0.7 },
  { left: "93%", top: "12%", size: 2, duration: 3.9, delay: 1.2 },
  { left: "10%", top: "36%", size: 2, duration: 3.4, delay: 1.5 },
  { left: "68%", top: "34%", size: 2, duration: 4.3, delay: 0.5 },
];

/**
 * Classic square Minecraft Pixel Moon in the upper-right sky
 */
function PixelMoon() {
  return (
    <motion.div
      className="pointer-events-none fixed top-12 right-10 sm:top-16 sm:right-20 z-[2] select-none"
      animate={{ opacity: [0.82, 0.96, 0.82] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <div
        className="absolute -inset-6 rounded-full blur-2xl opacity-30"
        style={{ background: "radial-gradient(circle, #fef3c7 0%, transparent 70%)" }}
      />
      <svg
        width="58"
        height="58"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ imageRendering: "pixelated" }}
      >
        <rect x="0" y="0" width="12" height="12" fill="#fef3c7" />
        <rect x="0" y="0" width="12" height="1" fill="#fffbeb" />
        <rect x="0" y="0" width="1" height="12" fill="#fffbeb" />
        <rect x="11" y="1" width="1" height="11" fill="#fde68a" />
        <rect x="1" y="11" width="11" height="1" fill="#fde68a" />
        {/* Subtle moon craters */}
        <rect x="2" y="3" width="3" height="2" fill="#f3e2aa" />
        <rect x="7" y="2" width="2" height="2" fill="#f3e2aa" />
        <rect x="6" y="7" width="3" height="3" fill="#ebd695" />
        <rect x="3" y="8" width="2" height="2" fill="#f3e2aa" />
      </svg>
    </motion.div>
  );
}

/**
 * Cozy animated pixel-art Minecraft Campfire sitting on the ground
 */
function CozyCampfire() {
  return (
    <div className="relative flex flex-col items-center select-none" aria-hidden="true">
      {/* Wide warm campfire hearth glow */}
      <motion.div
        className="absolute -inset-x-32 -top-24 -bottom-6 rounded-full pointer-events-none blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(251,146,60,0.42) 0%, rgba(245,158,11,0.16) 45%, transparent 72%)",
        }}
        animate={{
          opacity: [0.65, 0.95, 0.72, 1, 0.65],
          scale: [0.96, 1.05, 0.98, 1.03, 0.96],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Drifting pixel smoke puffs */}
      <motion.div
        className="absolute -top-10 left-1/2 -translate-x-2 w-3 h-3 bg-stone-400/35"
        style={{ imageRendering: "pixelated" }}
        animate={{
          y: [0, -70],
          x: [-4, 10],
          opacity: [0, 0.45, 0],
          scale: [0.8, 1.8],
        }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.div
        className="absolute -top-8 left-1/2 translate-x-1 w-2.5 h-2.5 bg-stone-300/30"
        style={{ imageRendering: "pixelated" }}
        animate={{
          y: [0, -82],
          x: [4, -10],
          opacity: [0, 0.4, 0],
          scale: [0.7, 1.7],
        }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeOut", delay: 1.6 }}
      />

      {/* Rising glowing embers */}
      <motion.div
        className="absolute -top-2 left-6 w-1.5 h-1.5 bg-amber-300"
        style={{ imageRendering: "pixelated", boxShadow: "0 0 6px #fbbf24" }}
        animate={{ y: [0, -48], x: [0, -8], opacity: [0, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.2 }}
      />
      <motion.div
        className="absolute -top-1 right-6 w-1.5 h-1.5 bg-orange-400"
        style={{ imageRendering: "pixelated", boxShadow: "0 0 6px #fb923c" }}
        animate={{ y: [0, -54], x: [0, 9], opacity: [0, 1, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: 1.1 }}
      />
      <motion.div
        className="absolute top-0 left-1/2 w-1 h-1 bg-yellow-200"
        style={{ imageRendering: "pixelated", boxShadow: "0 0 5px #fef08a" }}
        animate={{ y: [0, -42], x: [0, 4], opacity: [0, 0.9, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut", delay: 0.7 }}
      />

      <svg
        width="124"
        height="112"
        viewBox="0 0 26 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]"
        style={{ imageRendering: "pixelated" }}
      >
        {/* Flickering Outer Orange Flame */}
        <motion.g
          animate={{ y: [0, -0.6, 0, -0.4, 0], scaleY: [1, 1.06, 0.96, 1.03, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "13px 16px" }}
        >
          <rect x="12" y="2" width="2" height="2" fill="#f97316" />
          <rect x="10" y="4" width="6" height="3" fill="#f97316" />
          <rect x="8" y="7" width="10" height="5" fill="#ea580c" />
          <rect x="9" y="5" width="2" height="2" fill="#fb923c" />
          <rect x="15" y="6" width="2" height="3" fill="#fb923c" />
          <rect x="7" y="10" width="12" height="4" fill="#dc2626" />
        </motion.g>

        {/* Inner Golden Flame */}
        <motion.g
          animate={{ y: [0, -0.5, 0.2, -0.3, 0], scaleX: [1, 0.95, 1.04, 1] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "13px 15px" }}
        >
          <rect x="11" y="6" width="4" height="3" fill="#facc15" />
          <rect x="10" y="9" width="6" height="5" fill="#fbbf24" />
          <rect x="12" y="11" width="2" height="3" fill="#fef08a" />
        </motion.g>

        {/* Glowing Ember & Ash Bed */}
        <rect x="6" y="14" width="14" height="2" fill="#451a03" />
        <rect x="8" y="14" width="2" height="1" fill="#f97316" />
        <rect x="12" y="15" width="3" height="1" fill="#fbbf24" />
        <rect x="16" y="14" width="2" height="1" fill="#ef4444" />

        {/* Stone / Charcoal Base */}
        <rect x="3" y="21" width="20" height="2" fill="#1c120c" />
        <rect x="5" y="20" width="16" height="2" fill="#291a10" />

        {/* Crossed Oak Logs */}
        <rect x="4" y="15" width="18" height="3" fill="#5c3a1e" />
        <rect x="4" y="15" width="18" height="1" fill="#784b26" />
        <rect x="3" y="16" width="2" height="2" fill="#b48a5a" />
        <rect x="21" y="16" width="2" height="2" fill="#b48a5a" />

        {/* Front Oak Log */}
        <rect x="2" y="17" width="22" height="4" fill="#4a2e16" />
        <rect x="3" y="17" width="20" height="1" fill="#6b4423" />
        <rect x="6" y="19" width="14" height="1" fill="#3a2310" />
        <rect x="2" y="18" width="2" height="2" fill="#cfa776" />
        <rect x="22" y="18" width="2" height="2" fill="#cfa776" />
      </svg>
    </div>
  );
}

/**
 * Pixel lantern on an oak fence post for the left horizon
 */
function CozyLanternPost() {
  return (
    <div className="hidden md:flex flex-col items-center relative select-none" aria-hidden="true">
      <motion.div
        className="absolute -top-6 -left-6 w-20 h-20 rounded-full blur-xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(251,191,36,0.38) 0%, transparent 70%)",
        }}
        animate={{ opacity: [0.6, 1, 0.75, 0.95, 0.6] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg
        width="44"
        height="76"
        viewBox="0 0 11 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ imageRendering: "pixelated" }}
      >
        {/* Oak fence post + arm */}
        <rect x="2" y="2" width="2" height="17" fill="#4a2e16" />
        <rect x="2" y="2" width="1" height="17" fill="#6b4423" />
        <rect x="4" y="2" width="5" height="2" fill="#5c3a1e" />
        <rect x="4" y="2" width="5" height="1" fill="#784b26" />
        {/* Chain */}
        <rect x="7" y="4" width="1" height="2" fill="#64748b" />
        {/* Lantern */}
        <rect x="6" y="6" width="3" height="1" fill="#1e293b" />
        <rect x="5" y="7" width="5" height="1" fill="#334155" />
        <rect x="5" y="8" width="5" height="4" fill="#1e293b" />
        <rect x="6" y="8" width="3" height="3" fill="#fbbf24" />
        <rect x="7" y="9" width="1" height="2" fill="#fef08a" />
        <rect x="5" y="12" width="5" height="1" fill="#0f172a" />
      </svg>
    </div>
  );
}

/**
 * Full-width pixel grass & dirt horizon across the bottom of the page
 */
function MinecraftGroundHorizon() {
  return (
    <div className="relative w-full mt-auto pt-16 select-none" aria-hidden="true">
      {/* Props resting on top of the grass line */}
      <div className="relative max-w-5xl mx-auto px-8 flex items-end justify-between -mb-1.5 z-20">
        {/* Left: Oak Lantern Post + Tree Silhouette */}
        <div className="flex items-end gap-6">
          <div className="hidden lg:block opacity-60">
            <svg width="72" height="110" viewBox="0 0 18 28" fill="none" style={{ imageRendering: "pixelated" }}>
              <rect x="7" y="16" width="4" height="12" fill="#2d1a0d" />
              <rect x="2" y="10" width="14" height="7" fill="#1a2f15" />
              <rect x="3" y="5" width="12" height="6" fill="#213b1a" />
              <rect x="5" y="1" width="8" height="5" fill="#2a4a21" />
            </svg>
          </div>
          <CozyLanternPost />
        </div>

        {/* Center: Cozy Campfire */}
        <div className="mx-auto">
          <CozyCampfire />
        </div>

        {/* Right: Tent / Chest & Crafting Table Silhouette */}
        <div className="hidden md:flex items-end gap-4 opacity-80">
          <svg width="64" height="44" viewBox="0 0 16 11" fill="none" style={{ imageRendering: "pixelated" }}>
            {/* Crafting table */}
            <rect x="1" y="3" width="6" height="8" fill="#3a2310" />
            <rect x="1" y="3" width="6" height="2" fill="#6b4423" />
            <rect x="2" y="3" width="4" height="1" fill="#8c5a32" />
            {/* Chest */}
            <rect x="9" y="5" width="6" height="6" fill="#5c3a1e" />
            <rect x="9" y="5" width="6" height="2" fill="#784b26" />
            <rect x="11" y="6" width="2" height="2" fill="#e5a93b" />
          </svg>
        </div>
      </div>

      {/* Grass top pixel edge */}
      <div
        className="relative z-10 w-full h-4"
        style={{
          backgroundColor: "#3f6a24",
          borderTop: "3px solid #5c9132",
          backgroundImage:
            "repeating-linear-gradient(90deg, #4b7d2b 0px, #4b7d2b 16px, #35591d 16px, #35591d 32px, #588b31 32px, #588b31 44px)",
          boxShadow: "0 -6px 24px rgba(0, 0, 0, 0.55)",
        }}
      />

      {/* Rich dirt & bedrock ground strip */}
      <div
        className="relative z-10 w-full h-14 sm:h-16"
        style={{
          backgroundColor: "#2d1b0e",
          backgroundImage: `
            repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 18px, transparent 18px, transparent 36px),
            linear-gradient(180deg, #432814 0%, #2b180b 45%, #120904 100%)
          `,
          borderTop: "3px solid #261509",
        }}
      />
    </div>
  );
}

export default function NotFound() {
  const router = useRouter();
  const { setIsNotFound } = useSettings();
  const hasToken = useSyncExternalStore(subscribeNoop, getHasToken, getServerHasToken);

  // Hide global Navbar & MusicButton cleanly while on 404
  useEffect(() => {
    setIsNotFound(true);
    return () => setIsNotFound(false);
  }, [setIsNotFound]);

  return (
    <div
      data-mlj-not-found="true"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#080912] text-amber-100 select-none"
    >
      {/* ── Full-Viewport Twilight / Campfire Sky Backdrop ── */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage: "url('/hd-treehouse-bg.jpg')",
            filter: "blur(2px) saturate(0.8)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,10,20,0.92) 0%, rgba(16,13,18,0.88) 48%, rgba(42,22,9,0.92) 86%, #140a04 100%)",
          }}
        />
        {/* Warm campfire light pool near lower-center */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 50% 82%, rgba(245, 130, 32, 0.2) 0%, rgba(217, 119, 6, 0.07) 45%, transparent 75%)",
          }}
        />
      </div>

      {/* ── Twinkling Night Sky Stars ── */}
      <div className="fixed inset-0 pointer-events-none z-[1]" aria-hidden="true">
        {NIGHT_STARS.map((star, idx) => (
          <motion.div
            key={idx}
            className="absolute bg-amber-100"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              imageRendering: "pixelated",
              boxShadow: "0 0 6px rgba(254, 243, 199, 0.55)",
            }}
            animate={{ opacity: [0.2, 0.9, 0.2] }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: star.delay,
            }}
          />
        ))}
      </div>

      {/* ── Pixel Moon ── */}
      <PixelMoon />

      {/* ── Floating Warm Embers Across Full Page ── */}
      <div className="fixed inset-0 pointer-events-none opacity-45 z-[2]">
        <PixelParticles type="gold" count={22} />
      </div>

      {/* ── Minimal Corner HUD (Pure Minecraft F3 Vibe) ── */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-mono text-amber-200/60">
          <span className="w-2 h-2 rounded-full bg-amber-400/70 animate-pulse" />
          <span>Minecraft Life Journal</span>
          <span className="text-amber-500/35">&bull;</span>
          <span className="hidden sm:inline">Dimension: Overworld</span>
          <span className="hidden sm:inline text-amber-500/35">&bull;</span>
          <span>XYZ: ??? / 64 / ???</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300/90 text-[11px] font-mono tracking-widest uppercase">
          <Compass size={12} className="text-amber-400" />
          Chunk Not Generated &bull; 404
        </div>
      </header>

      {/* ── Open Center Hero (No Card Box!) ── */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          <h1
            className="font-bold tracking-wider text-amber-300 select-none"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "clamp(4.75rem, 11vw, 7.5rem)",
              lineHeight: 0.85,
              textShadow:
                "4px 4px 0 #2b180a, 0 0 36px rgba(251, 191, 36, 0.35)",
            }}
          >
            404
          </h1>

          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-amber-100 tracking-tight" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}>
            Lost beyond the world border...
          </h2>

          <p className="mt-3 text-sm sm:text-base text-amber-100/70 leading-relaxed max-w-lg" style={{ textShadow: "0 1px 6px rgba(0,0,0,0.9)" }}>
            This chunk hasn&apos;t been generated yet, or the trail faded into the night. Warm up by the campfire for a moment and warp back to safety.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={hasToken ? "/dashboard" : "/"}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 font-bold text-sm text-white rounded-md transition-transform active:translate-y-0.5 hover:brightness-110"
              style={{
                backgroundColor: "#d99b26",
                borderTop: "3px solid #ffd896",
                borderLeft: "3px solid #ffd896",
                borderBottom: "3px solid #8b6114",
                borderRight: "3px solid #8b6114",
                boxShadow: "0 4px 0 #4a3208, 0 10px 24px rgba(0,0,0,0.55)",
                textShadow: "0 1px 3px rgba(0,0,0,0.8)",
              }}
            >
              {hasToken ? <Map size={16} /> : <Home size={16} />}
              {hasToken ? "Back to Worlds" : "Return Home"}
            </Link>

            {hasToken && (
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 font-medium text-sm text-amber-100/85 hover:text-white rounded-md backdrop-blur-sm transition-all hover:bg-white/10"
                style={{
                  backgroundColor: "rgba(18, 11, 6, 0.55)",
                  border: "1px solid rgba(218, 165, 32, 0.28)",
                }}
              >
                <Home size={15} />
                Home
              </Link>
            )}

            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 font-medium text-sm text-amber-100/75 hover:text-white rounded-md backdrop-blur-sm transition-all hover:bg-white/10 cursor-pointer"
              style={{
                backgroundColor: "rgba(18, 11, 6, 0.45)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
              }}
            >
              <ArrowLeft size={15} />
              Go Back
            </button>
          </div>
        </motion.div>
      </main>

      {/* ── Full-Width Ground Horizon & Cozy Camp Scene ── */}
      <MinecraftGroundHorizon />
    </div>
  );
}
