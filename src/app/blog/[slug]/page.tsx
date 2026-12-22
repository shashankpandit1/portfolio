import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { Calendar, Clock, ArrowLeft, User } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Shashank Pandit Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
      </Link>

      {/* Header */}
      <header className="space-y-4 pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
          <span className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            {post.author}
          </span>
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

        <div className="flex flex-wrap gap-2 pt-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/20 dark:border-zinc-700/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Custom styled Markdown body */}
      <div 
        className="mt-8 prose max-w-none dark:prose-invert 
          text-zinc-800 dark:text-zinc-200 leading-relaxed space-y-6
          [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:tracking-tight [&>h2]:mt-10 [&>h2]:text-zinc-900 [&>h2]:dark:text-zinc-50
          [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:mt-8 [&>h3]:text-zinc-900 [&>h3]:dark:text-zinc-50
          [&>p]:text-base [&>p]:leading-7 [&>p]:text-zinc-700 [&>p]:dark:text-zinc-300
          [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ul]:text-zinc-700 [&>ul]:dark:text-zinc-300
          [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2
          [&>pre]:bg-zinc-950 [&>pre]:text-zinc-50 [&>pre]:p-4 [&>pre]:rounded-xl [&>pre]:overflow-x-auto [&>pre]:font-mono [&>pre]:text-xs [&>pre]:border [&>pre]:border-zinc-800/40
          [&>code]:font-mono [&>code]:bg-zinc-100 [&>code]:dark:bg-zinc-800 [&>code]:text-zinc-900 [&>code]:dark:text-zinc-100 [&>code]:px-1.5 [&>code]:py-0.5 [&>code]:rounded [&>code]:text-xs
          [&>pre>code]:bg-transparent [&>pre>code]:p-0 [&>pre>code]:text-zinc-50 [&>pre>code]:dark:text-zinc-50
          [&>blockquote]:border-l-4 [&>blockquote]:border-emerald-500 [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-zinc-600 [&>blockquote]:dark:text-zinc-400
        "
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
