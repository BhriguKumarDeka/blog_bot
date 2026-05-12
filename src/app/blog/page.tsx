import { getAllPostsMeta } from "@/lib/blog";
import { BlogListClient } from "@/components/blog/blog-list-client";
import { Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

export default function BlogPage() {
  const posts = getAllPostsMeta();
  
  // Extract unique tags from posts
  const tags = Array.from(new Set(posts.flatMap(post => post.tags)));

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center text-center mb-16">
        <AnimatedSection delay={0.05} className="mb-8">
           <div className="flex items-center gap-2 rounded-xl bg-accent-light px-4 py-2 text-sm font-bold text-accent">
              <Sparkles className="size-4" />
              Insights
           </div>
        </AnimatedSection>
        
        <AnimatedSection delay={0.1}>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-7xl">
            Focus & <span className="text-accent">Execution.</span>
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="mt-8 max-w-2xl">
          <p className="text-xl font-medium text-muted">
            Expert advice on reclaiming your time, mastering your inbox, and building high-output workflows.
          </p>
        </AnimatedSection>
      </div>

      <BlogListClient posts={posts} tags={tags} />
    </main>
  );
}
