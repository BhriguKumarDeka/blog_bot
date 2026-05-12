import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { MailCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#001a14] py-20 text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
              <MailCheck className="size-6" />
            </div>
            {siteConfig.name}
          </Link>
          <p className="mt-6 max-w-sm text-lg font-medium text-white/50 leading-relaxed">
            Everything you need to stay on top of your inbox. Clean, organize, and take control effortlessly.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-accent">
            Legal
          </h4>
          <div className="mt-6 flex flex-col gap-4 text-base font-bold text-white/70">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-accent">
            Connect
          </h4>
          <div className="mt-6 flex flex-col gap-4 text-base font-bold text-white/70">
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href={siteConfig.links.youtube} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              YouTube
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-20 w-full max-w-6xl border-t border-white/5 px-4 pt-10 text-sm font-bold text-white/20 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <span>&copy; {new Date().getFullYear()} {siteConfig.name}. Designed for focus.</span>
        <div className="flex gap-6">
           <span className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-accent" /> 100% Secure</span>
           <span className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-accent" /> Privacy First</span>
        </div>
      </div>
    </footer>
  );
}
