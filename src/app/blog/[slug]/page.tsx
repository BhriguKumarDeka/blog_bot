import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/blog-card";
import { ShareButtons } from "@/components/blog/share-buttons";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { getAllPostsMeta, getPostBySlug, getRelatedPosts } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = getAllPostsMeta();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.thumbnail }],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(slug, 3);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article>
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">{post.category}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
            <span>{post.author}</span>
            <span>{new Date(post.date).toLocaleDateString()}</span>
            <span>{post.readingTime} min read</span>
          </div>

          <div className="mt-8">
            <ShareButtons title={post.title} />
          </div>

          <div
            className="blog-content mt-10 space-y-4 text-zinc-700 dark:text-zinc-200"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <section className="mt-14">
            <h2 className="mb-6 text-2xl font-semibold">Related Posts</h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </section>
        </article>

        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <TableOfContents items={post.toc} />
        </div>
      </div>
    </main>
  );
}
