"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  Globe,
  Maximize2,
  Minimize2,
  Monitor,
  RefreshCw,
} from "lucide-react";

interface LivePreviewWindowProps {
  title: string;
  demoUrl?: string;
  /** Optional local screenshot/GIF shown when embedding is blocked */
  previewImage?: string;
  /** Set to false for sites that block iframes */
  allowEmbed?: boolean;
  /** Virtual desktop width in px used when scaling desktop view (default: 1440) */
  desktopWidth?: number;
}

const BLOCKED_EMBED_HOSTS = ["trukaps.com", "github.com", "linkedin.com"];

function isEmbedBlocked(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, "");
    return BLOCKED_EMBED_HOSTS.some(
      (blocked) => hostname === blocked || hostname.endsWith(`.${blocked}`)
    );
  } catch {
    return false;
  }
}

export function LivePreviewWindow({
  title,
  demoUrl,
  previewImage,
  allowEmbed = true,
  desktopWidth = 1440,
}: LivePreviewWindowProps) {
  const [expanded, setExpanded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [desktopScale, setDesktopScale] = useState(0.6);
  const [stageHeight, setStageHeight] = useState(390);
  const [stageWidth, setStageWidth] = useState(864);

  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!demoUrl?.trim()) return;

    const updateLayout = () => {
      const el = stageRef.current;
      if (!el) return;
      const containerWidth = el.clientWidth;
      const containerHeight = el.clientHeight;
      if (!containerWidth || !containerHeight) return;

      const nextScale = Math.min(1, containerWidth / desktopWidth);
      setDesktopScale(Number(nextScale.toFixed(4)));
      setStageHeight(containerHeight);
      setStageWidth(containerWidth);
    };

    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    if (stageRef.current) {
      observer.observe(stageRef.current);
    }
    window.addEventListener("resize", updateLayout);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateLayout);
    };
  }, [demoUrl, desktopWidth, expanded]);

  // Moved below useEffect to follow React's Rules of Hooks
  if (!demoUrl?.trim()) {
    return null;
  }

  const canEmbed = allowEmbed && !isEmbedBlocked(demoUrl);
  const fallbackImageUrl =
    previewImage ||
    `https://api.microlink.io/?url=${encodeURIComponent(
      demoUrl
    )}&screenshot=true&fullPage=true&meta=false&embed=screenshot.url`;

  const handleReload = () => {
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  const scaledWidth = Math.round(desktopWidth * desktopScale);
  const horizontalOffset = Math.max(
    0,
    Math.round((stageWidth - scaledWidth) / 2)
  );

  const windowContent = (
    <div
      className={`flex flex-col rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xl overflow-hidden transition-all duration-300 ${
        expanded
          ? "w-full h-[78vh] max-h-[680px]"
          : "w-full max-w-4xl mx-auto h-[380px] sm:h-[430px]"
      }`}
    >
      {/* Window Chrome / Top Toolbar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-zinc-100/90 dark:bg-zinc-900/90 border-b border-zinc-200/80 dark:border-zinc-800 shrink-0">
        {/* Traffic Lights */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        </div>

        {/* Address Bar */}
        <div className="flex-1 min-w-0 mx-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
            <Globe className="w-3 h-3 text-emerald-500 shrink-0" />
            <span className="truncate">{demoUrl}</span>
          </div>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <span
            title="Desktop view"
            className="p-1.5 rounded-md bg-accent/15 text-accent"
          >
            <Monitor className="w-3.5 h-3.5" />
          </span>
          <button
            type="button"
            onClick={handleReload}
            title="Reload preview"
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
            />
          </button>
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            title="Open in new tab"
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            title={expanded ? "Minimize window" : "Expand window"}
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            {expanded ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div
        ref={stageRef}
        className="relative flex-1 bg-zinc-100 dark:bg-zinc-900 overflow-hidden"
      >
        {isLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xs">
            <RefreshCw className="w-5 h-5 text-accent animate-spin" />
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {canEmbed
                ? "Booting live environment..."
                : "Generating live preview..."}
            </span>
          </div>
        )}

        {canEmbed ? (
          <div
            className="absolute top-0 origin-top-left bg-white"
            style={{
              left: `${horizontalOffset}px`,
              width: `${desktopWidth}px`,
              height: `${Math.ceil(stageHeight / desktopScale)}px`,
              transform: `scale(${desktopScale})`,
            }}
          >
            <iframe
              key={reloadKey}
              src={demoUrl}
              title={`${title} Live Preview`}
              onLoad={() => setIsLoading(false)}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="relative w-full h-full overflow-hidden bg-zinc-900 group/preview">
            <img
              key={reloadKey}
              src={fallbackImageUrl}
              alt={`${title} preview`}
              onLoad={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
              className="w-full h-auto min-h-full object-cover object-top transition-transform duration-[12000ms] ease-in-out group-hover/preview:-translate-y-[calc(100%-380px)]"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          </div>
        )}

        <div className="absolute bottom-2.5 right-2.5 z-10">
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900/85 text-zinc-100 hover:bg-zinc-900 backdrop-blur-xs shadow-sm transition-colors"
          >
            Open Full App <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );

  if (expanded) {
    return (
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} live preview`}
      >
        <div className="w-full max-w-5xl">{windowContent}</div>
      </div>
    );
  }

  return windowContent;
}
