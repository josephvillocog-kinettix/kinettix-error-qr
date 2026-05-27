/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
// @ts-ignore
import tikiLogo from "./assets/images/tiki_logo_1779885708669.png";

export default function App() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#050505] text-[#ffffff] p-6 font-sans select-none overflow-hidden">
      {/* Ambient background light radial-gradient */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(255, 77, 77, 0.05) 0%, transparent 70%)'
        }}
      />

      {/* Main Container tailored to the Elegant Dark specification */}
      <main 
        className="relative z-10 w-full max-w-sm flex flex-col items-center justify-center text-center p-8 sm:p-10 border border-[rgba(255,255,255,0.08)] rounded-[24px] shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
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

        {/* Visual Cue: Modern Centered Scanner with Tiki Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-36 h-36 flex items-center justify-center mb-8 bg-[#121212] border border-[rgba(255,255,255,0.05)] rounded-[24px] p-1"
        >
          {/* Scanner Corner Guides */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#ff4d4d] rounded-tl-[12px]" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#ff4d4d] rounded-tr-[12px]" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#ff4d4d] rounded-bl-[12px]" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#ff4d4d] rounded-br-[12px]" />
          
          {/* Main Logo Container displaying the Tiki custom image */}
          <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#1a1a1a] flex items-center justify-center p-3 relative">
            <img 
              src={tikiLogo} 
              alt="Tiki Logo" 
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
            You have scanned the wrong QR Code. Please try again!
          </p>
        </motion.div>
      </main>
    </div>
  );
}
