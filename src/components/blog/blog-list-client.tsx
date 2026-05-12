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
    <div className="space-y-12">
      <div className="space-y-6">
        <div className="relative">
           <Input
             value={query}
             onChange={(event) => setQuery(event.target.value)}
             placeholder="Search articles..."
             aria-label="Search blog posts"
             className="h-14 rounded-2xl border-accent-light bg-white px-6 font-medium text-foreground focus:ring-accent"
           />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...tags].map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-bold transition-all",
                activeTag === tag
                  ? "bg-accent text-white shadow-lg shadow-accent/20"
                  : "bg-accent-light text-accent hover:bg-accent/10",
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-[2.5rem] border-2 border-dashed border-accent-light p-20 text-center">
          <p className="text-lg font-bold text-muted">No posts match your search yet.</p>
        </div>
      )}
    </div>
  );
}
