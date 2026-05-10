"use client";

import { useMemo, useState } from "react";
import type { BlogFrontmatter } from "@/types/blog";
import { Input } from "@/components/ui/input";
import { BlogCard } from "@/components/blog/blog-card";
import { cn } from "@/lib/utils";

type BlogListClientProps = {
  posts: BlogFrontmatter[];
  tags: string[];
};

export function BlogListClient({ posts, tags }: BlogListClientProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("All");

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const inTag =
        activeTag === "All" ||
        post.tags.includes(activeTag) ||
        post.category === activeTag;
      const text = `${post.title} ${post.description} ${post.tags.join(" ")}`.toLowerCase();
      const inQuery = text.includes(query.toLowerCase());

      return inTag && inQuery;
    });
  }, [posts, activeTag, query]);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search articles"
          aria-label="Search blog posts"
        />
        <div className="flex flex-wrap gap-2">
          {["All", ...tags].map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors",
                activeTag === tag
                  ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                  : "border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900",
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700">
          No posts match your search yet.
        </div>
      )}
    </div>
  );
}
