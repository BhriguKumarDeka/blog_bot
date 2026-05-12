import Link from "next/link";
import { BlogCard } from "@/components/blog/blog-card";
import type { BlogFrontmatter } from "@/types/blog";

type HomeBlogSectionProps = {
  posts: BlogFrontmatter[];
};

export function HomeBlogSection({ posts }: HomeBlogSectionProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-foreground">From the blog</h2>
          <p className="mt-2 text-accent font-bold">Tips on productivity and inbox zero.</p>
        </div>
        <Link href="/blog" className="rounded-full bg-accent-light px-6 py-2 text-sm font-bold text-accent hover:bg-accent/10">
          View all
        </Link>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
