import Link from "next/link";
import Image from "next/image";
import type { BlogFrontmatter } from "@/types/blog";

type BlogCardProps = {
  post: BlogFrontmatter;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-zinc-50">
          <Link href={`/blog/${post.slug}`} className="text-zinc-950 hover:underline dark:text-zinc-50">
            {post.title}
          </Link>
        </h3>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">{post.description}</p>
        <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
          <span>{post.author}</span>
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
        </div>
      </div>
    </article>
  );
}
