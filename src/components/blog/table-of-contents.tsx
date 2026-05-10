import type { TocItem } from "@/types/blog";

type TableOfContentsProps = {
  items: TocItem[];
};

export function TableOfContents({ items }: TableOfContentsProps) {
  if (!items.length) {
    return null;
  }

  return (
    <aside className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-700 dark:text-zinc-400">
        Table of Contents
      </h2>
      <nav className="mt-4 space-y-2 text-sm">
        {items.map((item) => (
          <a
            key={`${item.id}-${item.level}`}
            href={`#${item.id}`}
            className={`block text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100 ${
              item.level === 3 ? "pl-4" : "pl-0"
            }`}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
