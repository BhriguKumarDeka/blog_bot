import Link from "next/link";
import { ShieldCheck, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ValuesSection() {
  return (
    <>
      <section className="py-24 bg-accent-light/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-16 text-3xl font-extrabold text-foreground sm:text-5xl">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Privacy First", text: "Your data stays yours. We never store your emails." },
              { icon: Sparkles, title: "Simple is Better", text: "We cut complexity to leave room for focus." },
              { icon: Users, title: "Human Centric", text: "Built for people, not just for machines." }
            ].map((value, i) => (
              <div key={i} className="rounded-3xl border border-accent-light bg-white p-10 text-center transition-all hover:shadow-2xl hover:-translate-y-1 shadow-xl shadow-accent/5">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-light text-accent shadow-inner">
                  <value.icon className="size-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-sm font-medium text-muted leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Already has shadow, but ensuring it matches */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
           <div className="rounded-[4rem] bg-[#d9e8df] p-12 text-center lg:p-20 shadow-2xl border border-accent/20">
              <h2 className="text-4xl font-extrabold text-foreground sm:text-6xl">Ready to join us?</h2>
              <p className="mx-auto mt-8 max-w-xl text-xl font-medium text-muted leading-relaxed">
                Experience the calm of a perfectly organized inbox.
              </p>
              <div className="mt-12">
                 <Link href="/contact">
                   <Button size="lg" className="h-16 rounded-full bg-white px-10 text-xl font-bold text-foreground shadow-sm hover:bg-slate-50 transition-all border border-slate-100">
                      Start Your Journey
                   </Button>
                 </Link>
              </div>
           </div>
        </div>
      </section>
    </>
  );
}
