"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Github, ExternalLink, Rocket, Database, Layers, ArrowRight } from "lucide-react";
import { getAllProjects } from "@/lib/portfolio";

const PROJECTS = getAllProjects();

export function Projects() {
  const [filter, setFilter] = useState<"all" | "frontend" | "fullstack" | "devops">("all");

  const filteredProjects = PROJECTS.filter(
    (project) => filter === "all" || project.category === filter
  );

  return (
    <section id="projects" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          Featured Engineering
        </h2>
        <p className="mt-4 text-zinc-500 dark:text-zinc-400">
          A selection of production-grade systems and clean user interfaces built for scale.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 mb-12 flex-wrap">
        {(["all", "frontend", "fullstack", "devops"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              filter === cat
                ? "bg-accent text-accent-foreground shadow-md shadow-accent/10"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={project.title}
              className="flex"
            >
              <Card className="relative flex flex-col w-full bg-white dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/40 hover:border-accent/50 dark:hover:border-accent/50 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden group cursor-pointer">
                <CardHeader className="p-6 pb-4">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <CardTitle className="text-xl font-bold group-hover:text-accent transition-colors">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="after:absolute after:inset-0 after:z-0 focus:outline-none"
                      >
                        {project.title}
                      </Link>
                    </CardTitle>
                    {project.category === "devops" ? (
                      <Database className="w-5 h-5 text-accent shrink-0" />
                    ) : project.category === "fullstack" ? (
                      <Layers className="w-5 h-5 text-accent shrink-0" />
                    ) : (
                      <Rocket className="w-5 h-5 text-accent shrink-0" />
                    )}
                  </div>
                  
                  {project.metrics && (
                    <span className="inline-flex items-center text-[11px] font-semibold text-accent px-2 py-0.5 rounded bg-accent/10 border border-accent/20 font-mono mb-2 w-fit">
                      {project.metrics}
                    </span>
                  )}
                  <CardDescription className="text-zinc-500 dark:text-zinc-400 text-sm mt-2 leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="px-6 py-2 flex-grow">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-medium font-mono rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/40 dark:border-zinc-700/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/40 flex items-center justify-between gap-4">
                  <div className="relative z-10 flex items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
                    >
                      <Github className="w-4 h-4" /> Codebase
                    </a>
                    {(project.demoURL || project.demo) && (
                      <a
                        href={project.demoURL ?? project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent/80 transition-colors"
                      >
                        Live Demo <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 group-hover:text-accent transition-colors">
                    Details
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
