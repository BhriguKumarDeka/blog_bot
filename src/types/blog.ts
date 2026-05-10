export type BlogFrontmatter = {
  slug: string;
  title: string;
  description: string;
  author: string;
  date: string;
  tags: string[];
  category: string;
  featured?: boolean;
  thumbnail: string;
};

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

export type BlogPost = BlogFrontmatter & {
  content: string;
  readingTime: number;
  toc: TocItem[];
};
