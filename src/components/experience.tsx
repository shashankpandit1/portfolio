"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Calendar, MapPin } from "lucide-react";
import { getAllExperiences } from "@/lib/portfolio";

const JOBS = getAllExperiences();

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-zinc-50/50 dark:bg-zinc-950/20 border-y border-zinc-200/50 dark:border-zinc-800/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Engineering Timeline
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">
            A track record of designing high-availability systems, optimizing databases, and delivering impactful software.
          </p>
        </div>

        <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-4 md:ml-6">
          {JOBS.map((job, idx) => (
            <motion.div
              key={job.slug}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative pl-8 pb-12 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-zinc-900 border-4 border-accent flex items-center justify-center shadow-sm" />

              <div className="relative group rounded-2xl p-5 -ml-2 border border-transparent hover:border-accent/40 hover:bg-white dark:hover:bg-zinc-900/40 hover:shadow-sm transition-all duration-300 cursor-pointer">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-accent transition-colors">
                      <Link
                        href={`/experience/${job.slug}`}
                        className="after:absolute after:inset-0 focus:outline-none"
                      >
                        {job.role}
                      </Link>
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-accent px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 w-fit">
                      <Calendar className="w-3.5 h-3.5" />
                      {job.duration}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                    <span className="flex items-center gap-1 text-zinc-700 dark:text-zinc-300">
                      <Briefcase className="w-3.5 h-3.5" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                  </div>

                  {/* Job Description Points */}
                  <ul className="mt-4 space-y-2.5 list-disc list-outside pl-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {job.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>

                  {/* Skill tags + View details cue */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-zinc-200/40 dark:border-zinc-800/40">
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 group-hover:text-accent transition-colors">
                      Details
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
