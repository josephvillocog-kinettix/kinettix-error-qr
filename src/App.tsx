/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2 } from "lucide-react";

// Pre-configured stable array of fire embers to ensure ultra-smooth performance and prevent recreation on render.
const EMBERS = Array.from({ length: 32 }, (_, i) => {
  const size = (i % 3 === 0 ? 1.5 : i % 3 === 1 ? 3 : 4) + Math.random() * 1.5;
  const isAmber = i % 2 === 0;
  return {
    id: i,
    left: `${(i * 3.1) % 100}%`, // Determinate pseudo-random dispersion across the width
    size,
    duration: 6 + (i % 5) * 2 + Math.random() * 2, // 6s to 16s range
    delay: (i % 10) * 1.2 + Math.random() * 1.5, // staggered starts
    drift: (i % 2 === 0 ? 30 : -30) + (Math.random() * 15 - 7.5), // drift path drift offset
    color: isAmber ? "#f59e0b" : "#ff4d4d", // elegant blend of amber gold and crimson ruby
    shadow: isAmber 
      ? "0 0 8px rgba(245, 158, 11, 0.8)" 
      : "0 0 8px rgba(255, 77, 77, 0.8)",
  };
});

export default function App() {
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchStatus() {
      try {
        const response = await fetch(
          "https://script.google.com/macros/s/AKfycbxi1CJQrLEgDvM2xgQQSeEWfDrR3MbRtLlz3zUGtA7Ll1SX26htKXGKktUU8cEPqVRu/exec"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch games status");
        }
        const data = await response.json();
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setIsEnabled(!!data[0].enabled);
        } else if (isMounted && data && typeof data === "object") {
          setIsEnabled("enabled" in data ? !!data.enabled : true);
        } else {
          if (isMounted) setIsEnabled(true); // fallback to true
        }
      } catch (err) {
        console.error("Error fetching games configuration:", err);
        if (isMounted) {
          // If we encounter any network or fetch failure, default to True (display Scan Error)
          setIsEnabled(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchStatus();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#050505] text-[#ffffff] p-6 font-sans select-none overflow-hidden">
      {/* Floating Ambient Fire Embers Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {EMBERS.map((ember) => (
          <motion.div
            key={ember.id}
            initial={{ 
              y: "115vh", 
              x: 0, 
              opacity: 0,
            }}
            animate={{ 
              y: "-15vh",
              x: [0, ember.drift, -ember.drift, 0],
              opacity: [0, 0.8, 0.4, 0],
            }}
            transition={{
              duration: ember.duration,
              repeat: Infinity,
              delay: ember.delay,
              ease: "linear",
            }}
            className="absolute rounded-full"
            style={{
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              backgroundColor: ember.color,
              boxShadow: ember.shadow,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex flex-col items-center justify-center text-center space-y-4"
          >
            <Loader2 className="w-8 h-8 text-neutral-500 animate-spin" />
            <p className="text-sm font-medium text-neutral-500 tracking-wider font-mono">
              LOADING SYSTEM...
            </p>
          </motion.div>
        ) : isEnabled === false ? (
          /* =========================================================
             STATE 1: TRIBAL GAMES HAS NOT STARTED (isEnabled === FALSE)
             ========================================================= */
          <motion.div
            key="not-started"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-sm flex flex-col items-center"
          >
            {/* Ambient gold/amber glow */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none z-0"
              style={{
                background: 'radial-gradient(circle, rgba(245, 158, 11, 0.04) 0%, transparent 70%)'
              }}
            />

            <main 
              className="relative z-10 w-full flex flex-col items-center justify-center text-center p-8 sm:p-10 border border-[rgba(255,255,255,0.06)] rounded-[24px] shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
              style={{
                background: 'radial-gradient(circle at top right, rgba(255, 255, 255, 0.02) 0%, transparent 70%), #0d0d0d'
              }}
            >
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block px-3 py-1.5 bg-[rgba(245,158,11,0.08)] text-[#f59e0b] text-[11px] font-bold uppercase tracking-[1.5px] rounded-full border border-[rgba(245,158,11,0.2)] mb-8"
              >
                In Progress
              </motion.div>

              {/* Visual Cue: Ambient pulses indicating dormant scanner state */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-36 h-36 flex items-center justify-center mb-8 bg-[#121212] border border-[rgba(255,255,255,0.05)] rounded-[24px] p-1"
              >
                {/* Gold Scanner Corner Guides */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#f59e0b] rounded-tl-[12px]" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#f59e0b] rounded-tr-[12px]" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#f59e0b] rounded-bl-[12px]" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#f59e0b] rounded-br-[12px]" />
                
                {/* Logo container */}
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#1a1a1a] flex items-center justify-center p-3 relative">
                  <img 
                    src="/assets/Asset_1.png" 
                    alt="Logo" 
                    className="w-full h-full object-contain object-center filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] grayscale opacity-50"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Golden slow-pulsing scanning bar indicating standby */}
                <motion.div
                  animate={{
                    opacity: [0.2, 0.6, 0.2]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut"
                  }}
                  className="absolute left-3 right-3 top-[67px] h-[2px] bg-[#f59e0b] shadow-[0_0_8px_rgba(245,158,11,0.5)] pointer-events-none"
                />
              </motion.div>

              {/* Text Area */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <h1 className="font-display font-light text-3xl tracking-tight text-[#f2f2f2]">
                  <span className="block text-xs uppercase tracking-[2px] text-neutral-500 font-bold mb-1">
                    Tribal Games
                  </span>
                  Pending
                </h1>
                
                <p className="text-neutral-400 font-medium text-[15px] leading-relaxed px-4 max-w-[280px] sm:max-w-xs mx-auto">
                  The tribal games has not started.
                </p>
              </motion.div>
            </main>
          </motion.div>
        ) : (
          /* =========================================================
             STATE 2: SCAN ERROR INDICATION (isEnabled === TRUE)
             ========================================================= */
          <motion.div
            key="scan-error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-sm flex flex-col items-center"
          >
            {/* Ambient ruby-red glow */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none z-0"
              style={{
                background: 'radial-gradient(circle, rgba(255, 77, 77, 0.05) 0%, transparent 70%)'
              }}
            />

            <main 
              className="relative z-10 w-full flex flex-col items-center justify-center text-center p-8 sm:p-10 border border-[rgba(255,255,255,0.08)] rounded-[24px] shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
              style={{
                background: 'radial-gradient(circle at top right, rgba(255, 255, 255, 0.03) 0%, transparent 70%), #0d0d0d'
              }}
            >
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block px-3 py-1.5 bg-[rgba(255,77,77,0.1)] text-[#ff4d4d] text-[11px] font-bold uppercase tracking-[1.5px] rounded-full border border-[rgba(255,77,77,0.2)] mb-8"
              >
                Scan Error
              </motion.div>

              {/* Visual Cue: Modern Centered Scanner with Custom Logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-36 h-36 flex items-center justify-center mb-8 bg-[#121212] border border-[rgba(255,255,255,0.05)] rounded-[24px] p-1"
              >
                {/* Crimson Scanner Corner Guides */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#ff4d4d] rounded-tl-[12px]" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#ff4d4d] rounded-tr-[12px]" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#ff4d4d] rounded-bl-[12px]" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#ff4d4d] rounded-br-[12px]" />
                
                {/* Main Logo Container displaying the custom image */}
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#1a1a1a] flex items-center justify-center p-3 relative">
                  <img 
                    src="/assets/Asset_1.png" 
                    alt="Logo" 
                    className="w-full h-full object-contain object-center filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Subtly moving ruby-red scanner indicator line */}
                <motion.div
                  animate={{
                    top: ["14px", "126px", "14px"]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.5,
                    ease: "easeInOut"
                  }}
                  className="absolute left-3 right-3 h-[2px] bg-[#ff4d4d] shadow-[0_0_10px_rgba(255,77,77,0.8)] pointer-events-none"
                />
              </motion.div>

              {/* Text Area */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                {/* Subheader and Elegant Display font for premium styling */}
                <h1 className="font-display font-light text-3xl tracking-tight text-[#f2f2f2]">
                  <span className="block text-xs uppercase tracking-[2px] text-neutral-500 font-bold mb-1">
                    System Alert
                  </span>
                  Oops!
                </h1>
                
                {/* Crucial feedback text centered exactly as requested */}
                <p className="text-neutral-400 font-medium text-[15px] leading-relaxed px-4 max-w-[280px] sm:max-w-xs mx-auto">
                  You have scanned the wrong QR Code.
                </p>
              </motion.div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
