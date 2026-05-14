import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { MailCheck } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-accent-light bg-white/80 backdrop-blur-xl dark:border-accent-light/10 dark:bg-background/80">
      <div className="mx-auto flex min-h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
            <MailCheck className="size-5" />
          </div>
          {siteConfig.name}
        </Link>
        
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <div className="h-4 w-px bg-accent-light" />
          <ThemeToggle />
          <a href="https://play.google.com/store/apps/details?id=com.codeSmithLabs.organizeemail" target="_blank" rel="noreferrer">
            <button className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-white hover:bg-accent/90">
              Download App
            </button>
          </a>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light text-accent">
             <MailCheck className="size-5" />
          </div>
        </div>
      </div>
    </header>
  );
}
