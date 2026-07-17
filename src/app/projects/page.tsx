import React from "react";
import Link from "next/link";
import { Projects } from "@/components/projects";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Engineering Projects | Shashank Pandit",
  description: "Showcase of systems architecture, fullstack systems, and open-source contributions by Shashank Pandit.",
};

export default function ProjectsPage() {
  return (
    <div className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <Projects />
    </div>
  );
}
