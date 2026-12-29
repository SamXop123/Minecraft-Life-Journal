"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Settings } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

const HIDDEN_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/",
];

/* ─── App logo icon with hover animation ─── */
function PickaxeIcon() {
  return (
    <motion.img
      src="/logo.png"
      alt="Minecraft Life Journal Logo"
      className="w-6 h-6 object-contain shrink-0"
      whileHover={{ rotate: -10, scale: 1.1 }}
      transition={{ duration: 0.2 }}
    />
  );
}

/* ─── Small decorative pixels ─── */
function DecorativePixels() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-amber-400/40"
          style={{
            left: `${15 + i * 15}%`,
            top: "50%",
            boxShadow: "0 0 3px rgba(255,180,60,0.3)",
          }}
          animate={{
            y: [-2, 2, -2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 3 + i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { openSettings, isNotFound } = useSettings();
  const [authenticated, setAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    setAuthenticated(!!localStorage.getItem("accessToken"));
  }, [pathname]);

  useEffect(() => {
    async function fetchUserProfile() {
      if (!authenticated) return;

      let token = localStorage.getItem("accessToken");
      if (!token) return;

      try {
        let res = await fetch("/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          const refreshRes = await fetch("/api/auth/refresh", {
            method: "POST",
          });

          if (refreshRes.ok) {
            const refreshData = await refreshRes.json();
            token = refreshData.accessToken;
            localStorage.setItem("accessToken", token);

            res = await fetch("/api/profile", {
              headers: { Authorization: `Bearer ${token}` },
            });
          }
        }

        if (res.ok) {
          const data = await res.json();
          setUserProfile(data.profile);
        }
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
      }
    }

    fetchUserProfile();
  }, [authenticated, pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    localStorage.removeItem("accessToken");
    router.push("/login");
  }

  // Hide navbar on public/landing/auth/share routes and 404 page
  if (
    isNotFound ||
    HIDDEN_ROUTES.includes(pathname) ||
    pathname.startsWith("/public/") ||
    pathname.startsWith("/share/") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/forgot-password")
  ) {
    return null;
  }

  return (
    <motion.nav
      className="mlj-global-chrome relative z-50 backdrop-blur-lg"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Dark glass background with layered depth */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "rgba(0,0,0,0.5)",
          borderBottom: "1px solid rgba(218,165,32,0.15)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,200,100,0.03)",
        }}
      />

      {/* Animated warm glow pulse */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,180,60,0.05) 0%, transparent 100%)",
        }}
        animate={{ opacity: [1, 0.7, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom edge — golden highlight with shimmer */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, rgba(218,165,32,0.25) 50%, transparent 95%)",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Decorative floating pixels */}
      <DecorativePixels />

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left Side: Home Button + Brand Title */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            title="Go to Landing Page"
            aria-label="Home"
            className="p-2 rounded-md transition-all duration-200 flex items-center justify-center group shrink-0"
            style={{
              color: "#b89868",
              backgroundColor: "rgba(0,0,0,0.25)",
              border: "2px solid",
              borderTopColor: "rgba(218,165,32,0.18)",
              borderRightColor: "rgba(80,50,15,0.35)",
              borderBottomColor: "rgba(60,40,10,0.45)",
              borderLeftColor: "rgba(100,60,20,0.28)",
              boxShadow: "0 2px 6px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,200,100,0.04)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#ffd896";
              e.currentTarget.style.backgroundColor = "rgba(218,165,32,0.2)";
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(218,165,32,0.25), inset 0 1px 0 rgba(255,200,100,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#b89868";
              e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.25)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 2px 6px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,200,100,0.04)";
            }}
          >
            <Home size={18} className="text-amber-400 group-hover:text-amber-300 transition-colors" />
          </Link>

          {/* Brand with Minecraft nameplate style */}
          <Link
            href="/dashboard"
            className="flex items-center gap-3 group relative"
          >
            {/* Decorative frame around brand */}
            <div
              className="absolute -inset-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "rgba(218,165,32,0.08)",
                border: "1px solid rgba(218,165,32,0.15)",
                boxShadow: "0 0 20px rgba(255,170,60,0.1), inset 0 1px 0 rgba(255,200,100,0.1)",
              }}
            />
            
            <div className="relative flex items-center gap-3">
              {/* Pixel corners decoration */}
              <div className="absolute -left-1 -top-1 w-1 h-1 bg-amber-400/30" />
              <div className="absolute -right-1 -top-1 w-1 h-1 bg-amber-400/30" />
              
              <PickaxeIcon />
              <span
                className="font-bold text-lg tracking-tight transition-all duration-200"
                style={{
                  color: "#ffe0b0",
                  textShadow: "0 2px 12px rgba(0,0,0,0.8), 0 0 30px rgba(255,170,60,0.15), 0 1px 0 rgba(255,255,255,0.1)",
                }}
              >
                <span className="group-hover:text-amber-200 transition-colors duration-200">
                  Minecraft
                </span>{" "}
                <span className="text-amber-500/80 group-hover:text-amber-400/90 transition-colors duration-200">
                  Life Journal
                </span>
              </span>
            </div>
          </Link>
        </div>

        {/* Nav links */}
        {authenticated && (
          <div className="flex items-center gap-2">
            {/* Dashboard Link - Minecraft button style */}
            <Link
              href="/dashboard"
              className="relative px-4 py-2 text-sm font-medium rounded-md transition-all duration-200"
              style={{
                color: pathname === "/dashboard" ? "#ffd896" : "#b89868",
                textShadow: "0 1px 6px rgba(0,0,0,0.8), 0 -1px 0 rgba(0,0,0,0.3)",
                backgroundColor: pathname === "/dashboard" 
                  ? "rgba(218,165,32,0.15)" 
                  : "rgba(0,0,0,0.2)",
                border: "2px solid",
                borderTopColor: pathname === "/dashboard"
                  ? "rgba(255,200,100,0.3)"
                  : "rgba(218,165,32,0.12)",
                borderRightColor: pathname === "/dashboard"
                  ? "rgba(160,100,30,0.4)"
                  : "rgba(80,50,15,0.3)",
                borderBottomColor: pathname === "/dashboard"
                  ? "rgba(80,50,15,0.5)"
                  : "rgba(60,40,10,0.4)",
                borderLeftColor: pathname === "/dashboard"
                  ? "rgba(218,165,32,0.2)"
                  : "rgba(100,60,20,0.25)",
                boxShadow: pathname === "/dashboard"
                  ? "0 2px 8px rgba(218,165,32,0.2), inset 0 1px 0 rgba(255,200,100,0.1)"
                  : "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ffd896";
                e.currentTarget.style.backgroundColor = "rgba(218,165,32,0.2)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(218,165,32,0.25), inset 0 1px 0 rgba(255,200,100,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color =
                  pathname === "/dashboard" ? "#ffd896" : "#b89868";
                e.currentTarget.style.backgroundColor =
                  pathname === "/dashboard" 
                    ? "rgba(218,165,32,0.15)" 
                    : "rgba(0,0,0,0.2)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = pathname === "/dashboard"
                  ? "0 2px 8px rgba(218,165,32,0.2), inset 0 1px 0 rgba(255,200,100,0.1)"
                  : "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)";
              }}
            >
              Dashboard
              {pathname === "/dashboard" && (
                <motion.div
                  className="absolute -bottom-1 left-1 right-1 h-0.5 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(218,165,32,0.5), rgba(255,180,60,0.7), rgba(218,165,32,0.5))",
                    boxShadow: "0 0 8px rgba(255,170,60,0.5)",
                  }}
                  layoutId="navIndicator"
                />
              )}
            </Link>

            {/* Separator */}
            <div className="flex flex-col gap-0.5 mx-1">
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.2)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.15)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.1)" }} />
            </div>

            {/* Companion Link - Minecraft button style */}
            <Link
              href="/companion"
              className="relative px-4 py-2 text-sm font-medium rounded-md transition-all duration-200"
              style={{
                color: pathname === "/companion" ? "#ffd896" : "#b89868",
                textShadow: "0 1px 6px rgba(0,0,0,0.8), 0 -1px 0 rgba(0,0,0,0.3)",
                backgroundColor: pathname === "/companion" 
                  ? "rgba(218,165,32,0.15)" 
                  : "rgba(0,0,0,0.2)",
                border: "2px solid",
                borderTopColor: pathname === "/companion"
                  ? "rgba(255,200,100,0.3)"
                  : "rgba(218,165,32,0.12)",
                borderRightColor: pathname === "/companion"
                  ? "rgba(160,100,30,0.4)"
                  : "rgba(80,50,15,0.3)",
                borderBottomColor: pathname === "/companion"
                  ? "rgba(80,50,15,0.5)"
                  : "rgba(60,40,10,0.4)",
                borderLeftColor: pathname === "/companion"
                  ? "rgba(218,165,32,0.2)"
                  : "rgba(100,60,20,0.25)",
                boxShadow: pathname === "/companion"
                  ? "0 2px 8px rgba(218,165,32,0.2), inset 0 1px 0 rgba(255,200,100,0.1)"
                  : "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ffd896";
                e.currentTarget.style.backgroundColor = "rgba(218,165,32,0.2)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(218,165,32,0.25), inset 0 1px 0 rgba(255,200,100,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color =
                  pathname === "/companion" ? "#ffd896" : "#b89868";
                e.currentTarget.style.backgroundColor =
                  pathname === "/companion" 
                    ? "rgba(218,165,32,0.15)" 
                    : "rgba(0,0,0,0.2)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = pathname === "/companion"
                  ? "0 2px 8px rgba(218,165,32,0.2), inset 0 1px 0 rgba(255,200,100,0.1)"
                  : "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)";
              }}
            >
              Companion
              {pathname === "/companion" && (
                <motion.div
                  className="absolute -bottom-1 left-1 right-1 h-0.5 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(218,165,32,0.5), rgba(255,180,60,0.7), rgba(218,165,32,0.5))",
                    boxShadow: "0 0 8px rgba(255,170,60,0.5)",
                  }}
                  layoutId="navIndicator"
                />
              )}
            </Link>

            {/* Separator */}
            <div className="flex flex-col gap-0.5 mx-1">
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.2)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.15)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.1)" }} />
            </div>

            {/* Profile Link - Minecraft button style with Avatar */}
            <Link
              href="/profile"
              className="relative px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 flex items-center gap-2"
              style={{
                color: pathname === "/profile" ? "#ffd896" : "#b89868",
                textShadow: "0 1px 6px rgba(0,0,0,0.8), 0 -1px 0 rgba(0,0,0,0.3)",
                backgroundColor: pathname === "/profile"
                  ? "rgba(218,165,32,0.15)"
                  : "rgba(0,0,0,0.2)",
                border: "2px solid",
                borderTopColor: pathname === "/profile"
                  ? "rgba(255,200,100,0.3)"
                  : "rgba(218,165,32,0.12)",
                borderRightColor: pathname === "/profile"
                  ? "rgba(160,100,30,0.4)"
                  : "rgba(80,50,15,0.3)",
                borderBottomColor: pathname === "/profile"
                  ? "rgba(80,50,15,0.5)"
                  : "rgba(60,40,10,0.4)",
                borderLeftColor: pathname === "/profile"
                  ? "rgba(218,165,32,0.2)"
                  : "rgba(100,60,20,0.25)",
                boxShadow: pathname === "/profile"
                  ? "0 2px 8px rgba(218,165,32,0.2), inset 0 1px 0 rgba(255,200,100,0.1)"
                  : "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ffd896";
                e.currentTarget.style.backgroundColor = "rgba(218,165,32,0.2)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(218,165,32,0.25), inset 0 1px 0 rgba(255,200,100,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color =
                  pathname === "/profile" ? "#ffd896" : "#b89868";
                e.currentTarget.style.backgroundColor =
                  pathname === "/profile"
                    ? "rgba(218,165,32,0.15)"
                    : "rgba(0,0,0,0.2)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = pathname === "/profile"
                  ? "0 2px 8px rgba(218,165,32,0.2), inset 0 1px 0 rgba(255,200,100,0.1)"
                  : "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)";
              }}
            >
              {/* Avatar */}
              <div
                className="relative w-8 h-8 rounded overflow-hidden shrink-0"
                style={{
                  border: "2px solid rgba(218,165,32,0.3)",
                  boxShadow: "0 0 8px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,200,100,0.1)",
                  imageRendering: "pixelated",
                }}
              >
                {userProfile?.avatarUrl ? (
                  <img
                    src={userProfile.avatarUrl}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                    style={{ imageRendering: "pixelated" }}
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, #8B6914 0%, #A07818 100%)",
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                      <rect x="5" y="3" width="6" height="6" fill="#FFE0B0" />
                      <rect x="4" y="9" width="8" height="4" fill="#B89868" />
                      <rect x="6" y="5" width="1" height="1" fill="#000" />
                      <rect x="9" y="5" width="1" height="1" fill="#000" />
                      <rect x="7" y="7" width="2" height="1" fill="#000" />
                    </svg>
                  </div>
                )}
              </div>

              <span>{userProfile?.username || "Profile"}</span>

              {pathname === "/profile" && (
                <motion.div
                  className="absolute -bottom-1 left-1 right-1 h-0.5 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(218,165,32,0.5), rgba(255,180,60,0.7), rgba(218,165,32,0.5))",
                    boxShadow: "0 0 8px rgba(255,170,60,0.5)",
                  }}
                  layoutId="navIndicator"
                />
              )}
            </Link>

            {/* Separator */}
            <div className="flex flex-col gap-0.5 mx-1">
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.2)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.15)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.1)" }} />
            </div>

            {/* Logout Button - Minecraft button style */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium rounded-md transition-all duration-200"
              style={{
                color: "#b89868",
                textShadow: "0 1px 6px rgba(0,0,0,0.8), 0 -1px 0 rgba(0,0,0,0.3)",
                backgroundColor: "rgba(0,0,0,0.25)",
                border: "2px solid",
                borderTopColor: "rgba(218,165,32,0.12)",
                borderRightColor: "rgba(80,50,15,0.3)",
                borderBottomColor: "rgba(60,40,10,0.4)",
                borderLeftColor: "rgba(100,60,20,0.25)",
                boxShadow: "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ff9090";
                e.currentTarget.style.backgroundColor = "rgba(200,50,50,0.15)";
                e.currentTarget.style.borderTopColor = "rgba(255,100,100,0.2)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(200,50,50,0.2), inset 0 1px 0 rgba(255,150,150,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#b89868";
                e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.25)";
                e.currentTarget.style.borderTopColor = "rgba(218,165,32,0.12)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,200,100,0.03)";
              }}
            >
              Logout
            </button>

            {/* Separator */}
            <div className="flex flex-col gap-0.5 mx-1">
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.2)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.15)" }} />
              <div className="w-px h-1.5" style={{ backgroundColor: "rgba(218,165,32,0.1)" }} />
            </div>

            {/* Settings Button - Rightmost Icon Button */}
            <button
              onClick={openSettings}
              title="Website Settings"
              aria-label="Settings"
              className="p-2 rounded-md transition-all duration-200 flex items-center justify-center group shrink-0"
              style={{
                color: "#b89868",
                backgroundColor: "rgba(0,0,0,0.25)",
                border: "2px solid",
                borderTopColor: "rgba(218,165,32,0.18)",
                borderRightColor: "rgba(80,50,15,0.35)",
                borderBottomColor: "rgba(60,40,10,0.45)",
                borderLeftColor: "rgba(100,60,20,0.28)",
                boxShadow: "0 2px 6px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,200,100,0.04)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ffd896";
                e.currentTarget.style.backgroundColor = "rgba(218,165,32,0.2)";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(218,165,32,0.25), inset 0 1px 0 rgba(255,200,100,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#b89868";
                e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.25)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 2px 6px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,200,100,0.04)";
              }}
            >
              <Settings className="w-4 h-4 text-amber-400 group-hover:rotate-45 group-hover:text-amber-300 transition-transform duration-300" />
            </button>
          </div>
        )}
      </div>
    </motion.nav>
  );
}
