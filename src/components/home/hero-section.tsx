import Image from "next/image";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-24">
      <AnimatedSection className="space-y-8" delay={0.05}>
        <div className="inline-flex items-center rounded-full bg-accent-light px-4 py-1.5 text-sm font-bold text-accent">
          <Sparkles className="mr-2 size-4" /> Email productivity for modern teams
        </div>
        <h1 className="max-w-xl text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-7xl">
          Turn inbox overload into <span className="text-accent">focused execution.</span>
        </h1>
        <p className="max-w-lg text-xl font-medium text-muted">
          Organize Email organizes email, prioritizes what matters, and gives you clean workflows so work
          moves without constant inbox checking.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="https://play.google.com/store/apps/details?id=com.codeSmithLabs.organizeemail" target="_blank" rel="noreferrer">
            <Button size="lg" className="h-14 rounded-full bg-accent px-8 text-lg font-bold hover:bg-accent/90">
              Download App
            </Button>
          </a>
          <Link href="/blog">
            <Button size="lg" variant="outline" className="h-14 rounded-full border-accent text-accent hover:bg-accent/5">
              Explore Blog
            </Button>
          </Link>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-bold text-muted">
          <p className="flex items-center gap-2"><Check className="size-5 text-accent" /> Setup in under 5 minutes</p>
          <p className="flex items-center gap-2"><Check className="size-5 text-accent" /> Works with existing email</p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="relative" delay={0.15}>
        <div className="absolute -inset-4 -z-10 rounded-3xl bg-accent/5 blur-3xl" />
        <div className="overflow-hidden rounded-[2.5rem] border-[12px] border-white bg-accent-light p-0 shadow-2xl">
          <Image
            src="/screenshots/screen-1.svg"
            alt="Organize Email Interface"
            width={600}
            height={800}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </AnimatedSection>
    </section>
  );
}
