import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/blog";
import { ArrowLeft, Clock, User, Calendar } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
      <AnimatedSection className="mb-12">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm font-bold text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          Back to blog
        </Link>
      </AnimatedSection>

      <AnimatedSection className="space-y-8" delay={0.1}>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-light px-3 py-1 text-[10px] font-black uppercase tracking-widest text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-4xl font-extrabold leading-tight text-foreground sm:text-6xl">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-6 border-y border-accent-light py-6 text-sm font-bold text-muted">
          <div className="flex items-center gap-2">
             <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
                <User className="size-4" />
             </div>
             {post.author}
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-accent" />
            {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-accent" />
            5 min read
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="relative mt-12 aspect-[21/9] overflow-hidden rounded-[3rem] border-[12px] border-white shadow-2xl" delay={0.2}>
        <Image src={post.thumbnail} alt={post.title} fill className="object-cover" priority />
      </AnimatedSection>

      <AnimatedSection className="prose prose-emerald prose-lg mt-16 max-w-none dark:prose-invert blog-content" delay={0.3}>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </AnimatedSection>

      <AnimatedSection className="mt-20 rounded-[3rem] bg-accent-light/50 p-12 text-center" delay={0.4}>
        <h3 className="text-2xl font-extrabold text-foreground">Want more insights?</h3>
        <p className="mt-4 text-lg font-medium text-muted">
          Join our newsletter to get the latest tips on productivity and inbox mastery.
        </p>
        <div className="mt-8 flex justify-center">
           <Link href="/contact">
              <button className="h-14 rounded-full bg-accent px-10 text-lg font-bold text-white hover:bg-accent/90">
                Join the list
              </button>
           </Link>
        </div>
      </AnimatedSection>
    </main>
  );
}
