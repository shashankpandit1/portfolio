"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/40 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-sm">
        
        {/* Left Side: Developer gears illustration */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 drop-shadow-xl hover:rotate-2 transition-transform duration-500">
            <Image
              src="/portfolio/not-found.png"
              alt="Developer sitting on gears"
              fill
              priority
              sizes="(max-w-768px) 100vw, 350px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Right Side: Programmatic 404, SVG Circuits, and GO HOME Action */}
        <div className="md:col-span-7 flex flex-col justify-center text-left space-y-4">
          
          {/* Big "404" text */}
          <div className="text-8xl sm:text-9xl font-black font-heading tracking-tighter text-primary dark:text-accent flex items-center select-none leading-none">
            4
            <span className="relative inline-block mx-1">
              0
              {/* Visual split line in the zero */}
              <span className="absolute inset-y-0 left-1/2 w-1 bg-white dark:bg-[#2C3E50] -translate-x-1/2 transform scale-y-110" />
            </span>
            4
          </div>


          {/* SVG Animated Circuit Lines linking 404 to Button */}
          <div className="w-full max-w-md h-32 relative">
            <svg
              className="w-full h-full text-zinc-300 dark:text-zinc-700"
              viewBox="0 0 300 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Arrowhead markers */}
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
                </marker>
                <marker
                  id="arrow-accent"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--color-accent)" />
                </marker>
              </defs>

              {/* Circuit Path 1: Pointing to Left Side of Go Home Button */}
              <path
                d="M 10 20 L 70 20 L 100 80 L 190 80"
                stroke="currentColor"
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />

              {/* Circuit Path 2: Pointing down to Top of Go Home Button */}
              <path
                d="M 120 15 L 200 15 L 200 54"
                stroke="currentColor"
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />

              {/* Circuit Path 3: Additional details */}
              <path
                d="M 40 45 L 120 45 L 140 65 L 180 65"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Circuit Path 4: Accent Line */}
              <path
                d="M 60 70 L 130 70 L 140 80 L 185 80"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                className="opacity-80"
              />
              
              <circle cx="180" cy="65" r="2.5" className="fill-zinc-400 dark:fill-zinc-600" />
            </svg>

            {/* Programmatic GO HOME button embedded relative to circuits */}
            <div className="absolute left-[196px] top-[60px]">
              <Link
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono font-bold text-xs uppercase tracking-wider hover:bg-accent hover:text-accent-foreground hover:scale-102 transition-all shadow-md border border-transparent hover:border-accent"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
