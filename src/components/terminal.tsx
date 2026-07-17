"use client";

import React, { useState } from "react";
import { Terminal as TerminalIcon, Sparkles } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

type Command = "help" | "skills" | "about" | "stats" | "clear";

export function TerminalConsole() {
  const userName = portfolioData.personal.name.split(" ")[0].toLowerCase();
  const host = `${userName}@portfolio`;

  const [history, setHistory] = useState<Array<{ type: "input" | "output"; text: string }>>([
    { type: "output", text: portfolioData.terminal.welcome },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleCommandSubmit = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase() as Command | string;
    if (!trimmed) return;

    let response = "";
    switch (trimmed) {
      case "help":
        response = "Available commands: 'about', 'skills', 'stats', 'clear'";
        break;
      case "about":
        response = portfolioData.terminal.about;
        break;
      case "skills":
        response = JSON.stringify(portfolioData.terminal.skills, null, 2);
        break;
      case "stats":
        response = JSON.stringify(portfolioData.terminal.stats, null, 2);
        break;
      case "clear":
        setHistory([]);
        setInputValue("");
        return;
      default:
        response = `Command '${trimmed}' not found. Type 'help' for valid options.`;
    }

    setHistory((prev) => [
      ...prev,
      { type: "input", text: cmdStr },
      { type: "output", text: response },
    ]);
    setInputValue("");
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-zinc-950/90 dark:bg-zinc-900/90 border border-zinc-200/20 dark:border-zinc-800/40 rounded-2xl shadow-2xl overflow-hidden font-mono text-xs text-zinc-300 backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 dark:bg-zinc-950/60 border-b border-zinc-200/10 dark:border-zinc-800/40">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-1 text-[10px] text-zinc-500">
          <TerminalIcon className="w-3 h-3" />
          <span>sh - {host}</span>
        </div>
        <div className="w-12" /> {/* spacer */}
      </div>

      {/* Terminal logs */}
      <div className="p-4 h-64 overflow-y-auto flex flex-col gap-2 scrollbar-thin scrollbar-thumb-zinc-800">
        {history.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap leading-relaxed">
            {line.type === "input" ? (
              <span className="text-accent">{host}:~$ {line.text}</span>
            ) : (
              <span className="text-zinc-300">{line.text}</span>
            )}
          </div>
        ))}
      </div>

      {/* Quick shortcuts */}
      <div className="px-4 py-2 bg-zinc-900/40 dark:bg-zinc-950/20 border-t border-zinc-200/10 dark:border-zinc-800/40 flex flex-wrap gap-2 items-center">
        <span className="text-[10px] text-zinc-500 flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Quick commands:
        </span>
        {(["about", "skills", "stats"] as Command[]).map((cmd) => (
          <button
            key={cmd}
            onClick={() => handleCommandSubmit(cmd)}
            className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-[10px] text-accent border border-zinc-700/30 cursor-pointer transition-all"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommandSubmit(inputValue);
        }}
        className="flex items-center px-4 py-3 bg-zinc-900/60 dark:bg-zinc-950/40 border-t border-zinc-200/10 dark:border-zinc-800/40"
      >
        <span className="text-accent mr-2">{host}:~$</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="help..."
          className="flex-1 bg-transparent border-0 outline-0 p-0 m-0 text-zinc-100 placeholder-zinc-600 focus:ring-0 text-xs font-mono"
        />
      </form>
    </div>
  );
}
