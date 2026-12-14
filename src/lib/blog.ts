import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  author: string;
  readTime: string;
  contentHtml: string;
  published: boolean;
}

export function getAllPosts(): Omit<Post, "contentHtml">[] {
  // Ensure directory exists
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
    // Write a dummy blog post to start
    const dummyPostPath = path.join(postsDirectory, "mastering-nextjs-performance.md");
    fs.writeFileSync(
      dummyPostPath,
      `---
title: "Mastering Next.js 15 Performance: Dynamic vs. Static Rendering"
date: "2026-07-15"
excerpt: "Deep dive into PPR (Partial Prerendering), server action caching strategies, and optimizing hydration for sub-second page loads."
tags: ["Next.js", "Performance", "React"]
author: "Shashank Pandit"
readTime: "6 min read"
published: true
---

Next.js has evolved significantly, particularly with the introduction of App Router and the latest features in version 15. For senior engineers, optimizing for core web vitals isn't just about minimizing bundle sizes; it's about leveraging the framework's native rendering paradigms.

## Understanding PPR (Partial Prerendering)

Partial Prerendering is one of the most exciting additions. It combines the speed of static rendering with the dynamism of server-side data fetching.

\`\`\`tsx
import { Suspense } from 'react';
import { PostList, PostListSkeleton } from '@/components/post-list';

export default function BlogPage() {
  return (
    <div>
      <h1>Our Engineering Blog</h1>
      <Suspense fallback={<PostListSkeleton />}>
        <PostList />
      </Suspense>
    </div>
  );
}
\`\`\`

## Key Strategies for Sub-Second Loads

1. **Leverage ISR (Incremental Static Regeneration):** For product lists or blog pages, keep content fresh without sacrificing speed.
2. **Optimize Hydration:** Eliminate unnecessary client-side context providers and components. Use CSS variables instead of JavaScript-driven theme values.
3. **Use the React Compiler:** In React 19, the compiler automatically memoizes components, eliminating the boilerplate of \`useMemo\` and \`useCallback\`.

Stay tuned for more updates!
`
    );
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || "Untitled Post",
        date: data.date || "",
        excerpt: data.excerpt || "",
        coverImage: data.coverImage || "",
        tags: data.tags || [],
        author: data.author || "Anonymous",
        readTime: data.readTime || "5 min read",
        published: data.published ?? true,
      };
    })
    .filter((post) => post.published);

  // Sort posts by date descending
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) return null;

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    const contentHtml = await marked.parse(content);

    return {
      slug,
      title: data.title || "Untitled Post",
      date: data.date || "",
      excerpt: data.excerpt || "",
      coverImage: data.coverImage || "",
      tags: data.tags || [],
      author: data.author || "Anonymous",
      readTime: data.readTime || "5 min read",
      published: data.published ?? true,
      contentHtml,
    };
  } catch (error) {
    console.error(`Error loading post by slug: ${slug}`, error);
    return null;
  }
}
