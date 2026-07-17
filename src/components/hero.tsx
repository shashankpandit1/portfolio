"use client";

import React from "react";
import { motion } from "framer-motion";
import { TerminalConsole } from "./terminal";
import { ArrowUpRight, ShieldCheck, Cpu, Zap, Users } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

export function Hero() {
  const METRICS = [
    { label: "Years Exp", val: portfolioData.personal.experienceYears, icon: Cpu },
    { label: "Prod SLA", val: portfolioData.personal.uptimeSLA, icon: ShieldCheck },
    { label: "Devs Mentored", val: portfolioData.personal.mentoredEngineers, icon: Users },
    { label: "APIs Scale", val: portfolioData.personal.apiRequestsScale, icon: Zap },
  ];

  return (
    <section id="home" className="relative overflow-hidden py-16 lg:py-24">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/10 dark:bg-accent/5 rounded-full filter blur-[80px] -z-10 animate-pulse duration-10000" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-primary/10 dark:bg-primary/5 rounded-full filter blur-[100px] -z-10 animate-pulse duration-[8000ms]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/25 text-accent dark:text-accent font-semibold text-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
              Available for Staff Roles & Consulting
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight"
            >
              Architecting{" "}
              <span className="bg-gradient-to-r from-accent via-primary to-secondary dark:from-accent dark:via-secondary dark:to-muted-foreground bg-clip-text text-transparent">
                Scale
              </span>
              . Crafting{" "}
              <span className="bg-gradient-to-r from-secondary via-accent to-primary dark:from-secondary dark:via-accent dark:to-foreground bg-clip-text text-transparent">
                Systems
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed"
            >
              {portfolioData.personal.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:scale-[1.02] transition-all shadow-md"
              >
                View Projects
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800/60 hover:scale-[1.02] transition-all"
              >
                Let's Talk
              </a>
            </motion.div>
          </div>

          {/* Console Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center w-full"
          >
            <TerminalConsole />
          </motion.div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 lg:mt-28">
          {METRICS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/30 border border-zinc-200/55 dark:border-zinc-800/40 backdrop-blur-sm shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold font-mono tracking-tight text-zinc-900 dark:text-zinc-50">
                  {item.val}
                </span>
                <item.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium uppercase tracking-wider">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
