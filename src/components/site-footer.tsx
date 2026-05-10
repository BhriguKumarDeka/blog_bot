import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-12 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">{siteConfig.name}</h3>
          <p className="mt-3 max-w-sm text-sm text-zinc-700 dark:text-zinc-300">
            Organize your inbox and protect deep work with an AI-first productivity system.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
            Legal
          </h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
            Social
          </h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
              LinkedIn
            </a>
            <a href={siteConfig.links.youtube} target="_blank" rel="noreferrer" className="hover:underline">
              YouTube
            </a>
            {siteConfig.links.twitter && (
              <a href={siteConfig.links.twitter} target="_blank" rel="noreferrer" className="hover:underline">
                X / Twitter
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 w-full max-w-6xl border-t border-zinc-200 px-4 pt-6 text-xs text-zinc-700 dark:border-zinc-800 dark:text-zinc-400 sm:px-6 lg:px-8">
        {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
