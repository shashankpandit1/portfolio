"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Briefcase, FolderCode, BookOpen, Mail } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Home: Home,
  Experience: Briefcase,
  Projects: FolderCode,
  Blog: BookOpen,
  Contact: Mail,
};

export function Dock() {
  const pathname = usePathname();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  
  // Dynamic Scroll Highlighting
  const [activeSection, setActiveSection] = useState("Home");
  
  // Idle state control
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    setIsVisible(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    
    if (!isHovered) {
      timerRef.current = setTimeout(() => {
        setIsVisible(false);
      }, 2000);
    }
  };

  useEffect(() => {
    window.addEventListener("mousemove", resetTimer);
    resetTimer();

    return () => {
      window.removeEventListener("mousemove", resetTimer);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isHovered]);

  // Scroll Spy for Landing Page Sections
  useEffect(() => {
    if (pathname !== "/") {
      if (pathname.startsWith("/blog")) {
        setActiveSection("Blog");
      }
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for detection

      const homeSection = document.getElementById("home");
      const experienceSection = document.getElementById("experience");
      const projectsSection = document.getElementById("projects");
      const contactSection = document.getElementById("contact");

      if (contactSection && scrollPosition >= contactSection.offsetTop) {
        setActiveSection("Contact");
      } else if (projectsSection && scrollPosition >= projectsSection.offsetTop) {
        setActiveSection("Projects");
      } else if (experienceSection && scrollPosition >= experienceSection.offsetTop) {
        setActiveSection("Experience");
      } else {
        setActiveSection("Home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial run
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex items-center justify-center w-full max-w-fit px-4">
      <AnimatePresence>
        {isVisible && (
          <motion.nav
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onMouseEnter={() => {
              setIsHovered(true);
              setIsVisible(true);
              if (timerRef.current) clearTimeout(timerRef.current);
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              timerRef.current = setTimeout(() => {
                setIsVisible(false);
              }, 2000);
            }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-full bg-white/70 dark:bg-zinc-900/70 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-xl shadow-2xl shadow-zinc-900/10 dark:shadow-none"
          >
            {portfolioData.navigation.map((item, idx) => {
              const Icon = ICON_MAP[item.name] || FolderCode;
              const isActive = activeSection === item.name;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative p-3 rounded-full flex items-center justify-center transition-colors group cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  aria-label={item.name}
                >
                  {/* Icon with Magnification */}
                  <motion.div
                    animate={{
                      scale: hoveredIdx === idx ? 1.25 : 1,
                      y: hoveredIdx === idx ? -4 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={`w-5 h-5 transition-colors ${
                      isActive ? "text-accent" : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
                    }`}
                  >
                    <Icon className="w-full h-full" />
                  </motion.div>

                  {/* Tooltip */}
                  <AnimatePresence>
                    {hoveredIdx === idx && (
                      <motion.span
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: -38, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute px-2.5 py-1 rounded-md bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 text-[10px] font-medium font-mono whitespace-nowrap shadow-md pointer-events-none"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              );
            })}

            {/* Separator */}
            <div className="h-6 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-1" />

            {/* Theme Toggle inside Dock */}
            <div className="relative flex items-center justify-center group">
              <ThemeToggle />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
