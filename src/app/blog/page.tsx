import React from "react";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

export const metadata = {
  title: "Engineering Blog | Shashank Pandit",
  description: "Technical writings about next-gen web frameworks, systems resilience, databases, and microservices architecture.",
};

export default function BlogListPage() {
  const posts = getAllPosts();

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <div className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Engineering Blog
        </h1>
        <p className="mt-4 text-zinc-500 dark:text-zinc-400 text-lg">
          Deep dives, architectural reviews, and tutorials on modern systems engineering.
        </p>
      </div>

      <div className="grid gap-8">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
            <Card className="bg-white dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/40 hover:border-zinc-300 dark:hover:border-zinc-700/60 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden">
              <CardHeader className="p-6">
                <div className="flex flex-wrap gap-4 items-center text-xs text-zinc-500 dark:text-zinc-400 mb-3">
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

                <CardTitle className="text-xl md:text-2xl font-bold group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                  {post.title}
                </CardTitle>

                <CardDescription className="text-zinc-600 dark:text-zinc-400 text-sm mt-3 leading-relaxed">
                  {post.excerpt}
                </CardDescription>

                <div className="flex flex-wrap gap-2 mt-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardHeader>

              <CardFooter className="px-6 py-4 bg-zinc-50/50 dark:bg-zinc-950/20 border-t border-zinc-100 dark:border-zinc-800/40 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
