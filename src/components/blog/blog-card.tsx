import Link from "next/link";
import Image from "next/image";
import type { BlogFrontmatter } from "@/types/blog";

type BlogCardProps = {
  post: BlogFrontmatter;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2.5rem] border border-accent-light bg-white transition-all hover:shadow-xl hover:shadow-accent/5">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
      </div>
      <div className="space-y-4 p-8">
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-light px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-extrabold leading-tight tracking-tight text-foreground">
          <Link href={`/blog/${post.slug}`} className="hover:text-accent transition-colors">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm font-medium text-muted">{post.description}</p>
        <div className="flex items-center justify-between border-t border-accent-light pt-4 text-xs font-bold text-accent">
          <span className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-accent-light flex items-center justify-center text-[10px]">
              {post.author.charAt(0)}
            </div>
            {post.author}
          </span>
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
        </div>
      </div>
    </article>
  );
}
