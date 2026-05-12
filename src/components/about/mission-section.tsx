import { Check, Target } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

export function MissionSection() {
  return (
    <section className="bg-accent-light/30 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <AnimatedSection className="space-y-8">
            <h2 className="text-4xl font-extrabold text-foreground sm:text-5xl">Our Mission</h2>
            <p className="text-lg font-medium text-muted">
              To empower 10 million professionals to reclaim 5 hours of their week by eliminating email clutter and prioritizing meaningful work.
            </p>
            <div className="space-y-4">
              {[
                "Eliminate digital distractions",
                "Prioritize human connection",
                "Automate the mundane",
                "Respect your time"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 font-bold text-foreground">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
                    <Check className="size-4" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection className="relative" delay={0.2}>
             <div className="overflow-hidden rounded-[2.5rem] border-[12px] border-white bg-white shadow-2xl">
                <div className="p-12 text-center">
                   <Target className="mx-auto size-20 text-accent mb-6" />
                   <h3 className="text-2xl font-bold text-foreground">Focused execution.</h3>
                   <p className="mt-4 text-muted">No noise. Just progress.</p>
                </div>
             </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
