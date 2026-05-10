import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import type { BlogFrontmatter, BlogPost, TocItem } from "@/types/blog";

const postsDirectory = path.join(process.cwd(), "src", "content", "posts");

function getMarkdownFiles() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"));
}

function calculateReadingTime(content: string) {
  const wordsPerMinute = 220;
  const wordCount = content.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

function createSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractToc(markdown: string): TocItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const toc: TocItem[] = [];
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();

    toc.push({
      id: createSlug(text),
      text,
      level,
    });
  }

  return toc;
}

async function markdownToHtml(markdown: string) {
  const processed = await remark().use(html).process(markdown);
  return processed.toString();
}

function addHeadingIds(htmlContent: string) {
  return htmlContent.replace(/<(h[2-3])>(.*?)<\/\1>/g, (_match, tag, text) => {
    const plainText = String(text).replace(/<[^>]*>/g, "");
    const id = createSlug(plainText);
    return `<${tag} id="${id}">${text}</${tag}>`;
  });
}

function normalizeFrontmatter(data: Record<string, unknown>): BlogFrontmatter {
  return {
    slug: String(data.slug ?? ""),
    title: String(data.title ?? "Untitled"),
    description: String(data.description ?? ""),
    author: String(data.author ?? "MailPilot Team"),
    date: String(data.date ?? new Date().toISOString()),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    category: String(data.category ?? "General"),
    featured: Boolean(data.featured),
    thumbnail: String(data.thumbnail ?? "/window.svg"),
  };
}

export function getAllPostsMeta(): BlogFrontmatter[] {
  const files = getMarkdownFiles();

  return files
    .map((fileName) => {
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return normalizeFrontmatter(data as Record<string, unknown>);
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const files = getMarkdownFiles();
  const target = files.find((file) => file.replace(/\.md$/, "") === slug);

  if (!target) {
    return null;
  }

  const fullPath = path.join(postsDirectory, target);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = normalizeFrontmatter(data as Record<string, unknown>);
  const htmlContent = addHeadingIds(await markdownToHtml(content));

  return {
    ...frontmatter,
    content: htmlContent,
    readingTime: calculateReadingTime(content),
    toc: extractToc(content),
  };
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const postsMeta = getAllPostsMeta();
  const posts = await Promise.all(postsMeta.map((post) => getPostBySlug(post.slug)));

  return posts.filter((post): post is BlogPost => Boolean(post));
}

export function getFeaturedPosts(limit = 3): BlogFrontmatter[] {
  return getAllPostsMeta()
    .filter((post) => post.featured)
    .slice(0, limit);
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();

  for (const post of getAllPostsMeta()) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }

  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogFrontmatter[] {
  const posts = getAllPostsMeta();
  const currentPost = posts.find((post) => post.slug === currentSlug);

  if (!currentPost) {
    return posts.filter((post) => post.slug !== currentSlug).slice(0, limit);
  }

  return posts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) => currentPost.tags.includes(tag)).length;
      const score = sharedTags * 2 + Number(post.category === currentPost.category);
      return { post, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post }) => post);
}
