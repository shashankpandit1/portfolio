import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import { LivePreviewWindow } from "./live-preview-window";

export interface DetailNavItem {
  slug: string;
  title: string;
}

interface DetailPageShellProps {
  kind: "project" | "experience";
  basePath: "/projects" | "/experience";
  backHref: string;
  backLabel: string;
  badge: string;
  title: string;
  subtitle?: string;
  metrics?: string;
  overview: string;
  responsibilities?: string[];
  highlights?: string[];
  architecture?: string[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  prev?: DetailNavItem;
  next?: DetailNavItem;
}

export function DetailPageShell({
  kind,
  basePath,
  backHref,
  backLabel,
  badge,
  title,
  subtitle,
  metrics,
  overview,
  responsibilities = [],
  highlights = [],
  architecture = [],
  tags,
  githubUrl,
  demoUrl,
  prev,
  next,
}: DetailPageShellProps) {
  const hasLiveDemo = Boolean(demoUrl?.trim());

  return (
    <article className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back navigation */}
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {backLabel}
      </Link>

      {/* Header */}
      <header className="pb-8 border-b border-zinc-200/70 dark:border-zinc-800/70 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-accent/15 text-accent border border-accent/25 font-mono">
            {badge}
          </span>
          {metrics && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 font-mono">
              {metrics}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium">
            {subtitle}
          </p>
        )}

        {(githubUrl || demoUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 hover:opacity-90 transition-opacity"
              >
                <Github className="w-4 h-4" />
                View Codebase
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
              >
                Launch Live App
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </header>

      {/* Main Split: Detailed Explanation + Optional Live Running Window */}
      <div
        className={`mt-10 grid grid-cols-1 gap-10 items-start ${
          hasLiveDemo ? "lg:grid-cols-12" : "max-w-4xl"
        }`}
      >
        {/* Left: Detailed Explanation */}
        <div className={`${hasLiveDemo ? "lg:col-span-6" : ""} space-y-8`}>
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              Detailed Overview
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {overview}
            </p>
          </section>

          {responsibilities.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Key Contributions &amp; Impact
              </h2>
              <ul className="space-y-2.5">
                {responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {highlights.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Engineering Highlights
              </h2>
              <ul className="space-y-2.5">
                {highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed rounded-xl bg-white dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-800/50 p-3.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {architecture.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <Layers className="w-4 h-4 text-accent" />
                System Architecture
              </h2>
              <div className="space-y-2.5">
                {architecture.map((layer, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60 px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                  >
                    {layer}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200/60 dark:border-zinc-700/40"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Small Live Window (only rendered when demoURL is provided) */}
        {hasLiveDemo && demoUrl && (
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-mono">
                {kind === "project" ? "Live Project Window" : "Live Work Showcase"}
              </span>
              <span className="text-[11px] font-mono text-zinc-400">
                Live Embed
              </span>
            </div>

            <LivePreviewWindow
              title={title}
              demoUrl={demoUrl}
            />
          </div>
        )}
      </div>

      {/* Previous / Next Navigation */}
      {(prev || next) && (
        <nav
          aria-label="More items"
          className="mt-16 pt-8 border-t border-zinc-200/70 dark:border-zinc-800/70 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prev ? (
            <Link
              href={`${basePath}/${prev.slug}`}
              className="group flex flex-col gap-1 p-4 rounded-2xl border border-zinc-200/70 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/40 hover:border-accent/50 transition-colors"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
                Previous
              </span>
              <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-accent transition-colors">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={`${basePath}/${next.slug}`}
              className="group flex flex-col items-end text-right gap-1 p-4 rounded-2xl border border-zinc-200/70 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/40 hover:border-accent/50 transition-colors"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Next
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-accent transition-colors">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
