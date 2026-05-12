import Link from "next/link";
import Image from "next/image";
import type { BlogFrontmatter } from "@/types/blog";

type BlogCardProps = {
  post: BlogFrontmatter;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[2.5rem] border border-accent-light bg-white shadow-xl shadow-accent/5 transition-all hover:shadow-2xl hover:-translate-y-1">
      <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
        <div className="absolute left-6 top-6">
          <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-accent backdrop-blur-sm">
            {post.category}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-8">
        <div className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-muted">
          <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          <span className="h-1 w-1 rounded-full bg-accent/30" />
          <span>{post.author}</span>
        </div>
        <Link href={`/blog/${post.slug}`}>
          <h3 className="mb-4 text-xl font-extrabold leading-tight text-foreground transition-colors group-hover:text-accent">
            {post.title}
          </h3>
        </Link>
        <p className="mb-6 line-clamp-2 text-sm font-medium leading-relaxed text-muted">
          {post.description}
        </p>
        <div className="mt-auto pt-4">
          <Link
            href={`/blog/${post.slug}`}
            className="text-xs font-black uppercase tracking-widest text-accent transition-colors hover:text-foreground"
          >
            Read article →
          </Link>
        </div>
      </div>
    </article>
  );
}
