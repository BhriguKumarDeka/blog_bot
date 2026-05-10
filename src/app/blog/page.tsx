import type { Metadata } from "next";
import { BlogListClient } from "@/components/blog/blog-list-client";
import { BlogCard } from "@/components/blog/blog-card";
import { getAllPostsMeta, getAllTags, getFeaturedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read practical guides on email workflow, focus systems, and team productivity.",
};

export default function BlogPage() {
  const posts = getAllPostsMeta();
  const featured = getFeaturedPosts(2);
  const tags = getAllTags();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="mb-10 space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Insights</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">MailPilot Blog</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-300">
          A scalable content layer built for manual publishing now and AI-assisted publishing later.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 text-xl font-semibold">Featured</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-xl font-semibold">All Articles</h2>
        <BlogListClient posts={posts} tags={tags} />
      </section>
    </main>
  );
}
