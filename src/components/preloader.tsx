"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const STEPS = [
  "INITIALIZING PORTFOLIO PROTOCOL...",
  "SCANNING USER IDENTIFICATION...",
  "VERIFYING SECURITY CREDENTIALS...",
  "ESTABLISHING SECURE GATEWAY...",
  "TRANSCRIPTION STABLE."
];

const FRAME_DURATION = 1200; // 1.2 seconds per scanning phase

export function Preloader() {
  const [frame, setFrame] = useState(0);
  const [statusText, setStatusText] = useState(STEPS[0]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    // Lock scroll on mount
    document.body.style.overflow = "hidden";

    // Cycle through the 4 face states: face-0.png -> face-1.png -> face-2.png -> face-3.png
    const frameInterval = setInterval(() => {
      setFrame((prev) => {
        if (prev < 3) {
          return prev + 1;
        } else {
          clearInterval(frameInterval);
          return 3;
        }
      });
    }, FRAME_DURATION);

    return () => {
      clearInterval(frameInterval);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (frame === 0) setStatusText(STEPS[0]);
    if (frame === 1) setStatusText(STEPS[1]);
    if (frame === 2) setStatusText(STEPS[2]);
    if (frame === 3) {
      setStatusText(STEPS[3]);
      // Wait to finish
      const finishTimeout = setTimeout(() => {
        setStatusText(STEPS[4]);
        setIsCompleted(true);
        document.body.style.overflow = "";
        
        const unmountTimeout = setTimeout(() => {
          setIsUnmounted(true);
        }, 800);
        return () => clearTimeout(unmountTimeout);
      }, FRAME_DURATION + 300);
      return () => clearTimeout(finishTimeout);
    }
  }, [frame]);

  if (isUnmounted) return null;

  // Determine direction of rotation based on current scan frame
  const isClockwise = frame % 2 === 0;

  return (
    <AnimatePresence>
      {!isCompleted && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-[#FFF8E1] dark:bg-[#2C3E50] flex flex-col items-center justify-center font-mono text-xs select-none"
        >
          {/* Outer Scanner Border & Animations */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            
            {/* Programmatic SVG Circular Scanner Arrows */}
            <motion.svg
              className="absolute inset-0 w-full h-full text-accent"
              viewBox="0 0 100 100"
              animate={{ rotate: isClockwise ? 360 : -360 }}
              transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
            >
              {/* Spinning outer dotted ring */}
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="8 8"
                fill="transparent"
                className="opacity-70"
              />
              {/* Spinner heads */}
              <path
                d="M 50 4 A 46 46 0 0 1 96 50"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                fill="transparent"
              />
              <path
                d="M 50 96 A 46 46 0 0 1 4 50"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                fill="transparent"
              />
            </motion.svg>

            {/* Inner frame wrapper holding the clean face */}
            <div className="w-[140px] h-[140px] rounded-full overflow-hidden relative bg-white border border-zinc-200/20 dark:border-zinc-800/40 shadow-inner flex items-center justify-center">
              
              {/* Load clean face images dynamically with smooth cross-fade opacity */}
              <div className="w-full h-full relative">
                {[0, 1, 2, 3].map((idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: frame === idx ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Image
                      src={`/portfolio/face${idx}.png`}
                      alt={`Scan frame ${idx}`}
                      fill
                      priority
                      sizes="140px"
                      className="object-contain p-2"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Dynamic Scanning Laser Bar - Synchronized with frame changes */}
              <motion.div
                animate={{
                  top: isClockwise ? "85%" : "15%"
                }}
                transition={{
                  duration: FRAME_DURATION / 1000, // Sync perfectly to 1.2s interval
                  ease: "easeInOut"
                }}
                className="absolute inset-x-4 h-[2.5px] bg-accent shadow-[0_0_12px_var(--color-accent)] z-20"
              />
            </div>
          </div>

          {/* Progress & Console Logs */}
          <div className="mt-8 text-center space-y-2 max-w-xs px-4">
            <div className="h-4 flex items-center justify-center font-bold text-[#51423E] dark:text-[#ECF0F1] tracking-wide">
              {statusText}
            </div>
            
            {/* Progress Bar */}
            <div className="w-48 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full mx-auto overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${(frame + 1) * 25}%` }}
                transition={{ duration: 0.6 }}
                className="h-full bg-accent"
              />
            </div>
            
            <div className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold uppercase">
              Biometric Scan // Pandit.init()
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
