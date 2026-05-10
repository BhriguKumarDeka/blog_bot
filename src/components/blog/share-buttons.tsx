"use client";

import { useEffect, useState } from "react";
import { LinkIcon } from "lucide-react";

type ShareButtonsProps = {
  title: string;
};

export function ShareButtons({ title }: ShareButtonsProps) {
  const encodedTitle = encodeURIComponent(title);
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  return (
    <div className="flex flex-wrap gap-2">
      <a
        className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer"
      >
        Share on X
      </a>
      <a
        className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
        target="_blank"
        rel="noreferrer"
      >
        Share on LinkedIn
      </a>
      <button
        className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        onClick={async () => {
          if (!currentUrl) {
            return;
          }

          await navigator.clipboard.writeText(currentUrl);
        }}
      >
        <LinkIcon className="size-4" /> Copy link
      </button>
    </div>
  );
}
