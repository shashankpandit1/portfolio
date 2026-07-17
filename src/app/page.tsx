import React from "react";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { ContactForm } from "@/components/contact";
import { getAllPosts } from "@/lib/blog";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Home() {
  // Fetch latest 2 posts for the homepage preview
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section (includes metrics) */}
      <Hero />

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />

      {/* Blog Preview Section */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
              Latest Engineering Insights
            </h2>
            <p className="mt-4 text-zinc-500 dark:text-zinc-400">
              Thoughts on software design, systems scalability, and performance optimization.
            </p>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
          >
            Visit Engineering Blog
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {latestPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex">
              <Card className="flex flex-col w-full bg-white dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/40 hover:border-zinc-300 dark:hover:border-zinc-700/60 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden">
                <CardHeader className="p-6 flex-grow">
                  <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <CardTitle className="text-xl font-bold group-hover:text-accent transition-colors">
                    {post.title}
                  </CardTitle>

                  <CardDescription className="text-zinc-600 dark:text-zinc-400 text-sm mt-3 leading-relaxed">
                    {post.excerpt}
                  </CardDescription>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <ContactForm />
    </div>
  );
}
