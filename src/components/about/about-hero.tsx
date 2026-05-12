import { Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

export function AboutHero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <AnimatedSection delay={0.05} className="mb-8">
           <div className="flex items-center gap-2 rounded-xl bg-accent-light px-4 py-2 text-sm font-bold text-accent">
              <Sparkles className="size-4" />
              Our Story
           </div>
        </AnimatedSection>
        
        <AnimatedSection delay={0.1}>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-7xl">
            We&apos;re building the <br />
            future of <span className="text-accent">focused work.</span>
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="mt-10 max-w-2xl">
          <p className="text-xl font-medium text-muted">
            Organize Email was born from the frustration of constant digital noise. We believe your inbox should be a tool for execution, not a source of anxiety.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
