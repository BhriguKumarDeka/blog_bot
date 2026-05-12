import Image from "next/image";
import Link from "next/link";
import { Check, MailCheck, ShieldCheck, Sparkles, Target, Users, Globe, ExternalLink } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";

const team = [
  {
    name: "Vivek Kumar",
    role: "Developer",
    description: "Specializing in frontend architecture and high-performance React components.",
    socials: { github: "#", linkedin: "#", twitter: "#" }
  },
  {
    name: "Aman Singh",
    role: "Full Stack Engineer",
    description: "Expert in scalable backend systems and seamless end-to-end user experiences.",
    socials: { github: "#", linkedin: "#", twitter: "#" }
  },
  {
    name: "MH Niveda",
    role: "QA Engineer",
    description: "Dedicated to ensuring the highest standards of software quality and reliability.",
    socials: { github: "#", linkedin: "#" }
  },
  {
    name: "Vinayak Iyer",
    role: "Advisor",
    description: "Strategist with a focus on product growth and long-term technical vision.",
    socials: { linkedin: "#", twitter: "#" }
  }
];

export default function About() {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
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

      {/* Meet the Team Section - Professional Grid */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-20 text-center">
           <h2 className="text-4xl font-extrabold text-foreground sm:text-6xl">Meet the Team</h2>
           <p className="mt-6 text-xl font-medium text-muted max-w-2xl mx-auto">
              The engineers and visionaries dedicated to making your inbox a place of focus.
           </p>
        </AnimatedSection>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} className="flex flex-col items-center text-center group" delay={0.1 * i}>
              {/* Circular Avatar Placeholder */}
              <div className="relative mb-8 h-44 w-44">
                <div className="absolute inset-0 rounded-full bg-accent-light flex items-center justify-center border-4 border-white shadow-xl transition-all group-hover:scale-105 group-hover:border-accent/10">
                   <Users className="size-16 text-accent/20" />
                   <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/10 to-transparent" />
                </div>
                <div className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full bg-white shadow-md flex items-center justify-center">
                   <div className="h-4 w-4 rounded-full bg-accent animate-pulse" />
                </div>
              </div>
              
              <div className="space-y-4 px-4">
                <h3 className="text-2xl font-extrabold text-foreground">{member.name}</h3>
                <p className="text-sm font-black uppercase tracking-widest text-accent">{member.role}</p>
                <p className="text-sm font-medium text-muted leading-relaxed">
                   {member.description}
                </p>
                
                {/* Social Icons Placeholders - Using Generic Icons to avoid export errors */}
                <div className="flex justify-center gap-4 pt-4">
                   {member.socials.github && (
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-light text-accent transition-colors hover:bg-accent hover:text-white cursor-pointer">
                         <Globe className="size-4" />
                      </div>
                   )}
                   {member.socials.linkedin && (
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-light text-accent transition-colors hover:bg-accent hover:text-white cursor-pointer">
                         <ExternalLink className="size-4" />
                      </div>
                   )}
                   {member.socials.twitter && (
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-light text-accent transition-colors hover:bg-accent hover:text-white cursor-pointer">
                         <ExternalLink className="size-4" />
                      </div>
                   )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-accent-light/30 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-16 text-3xl font-extrabold text-foreground sm:text-5xl">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Privacy First", text: "Your data stays yours. We never store your emails." },
              { icon: Sparkles, title: "Simple is Better", text: "We cut complexity to leave room for focus." },
              { icon: Users, title: "Human Centric", text: "Built for people, not just for machines." }
            ].map((value, i) => (
              <div key={i} className="rounded-3xl border border-accent-light bg-white p-10 text-center transition-all hover:shadow-xl hover:shadow-accent/5">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-light text-accent">
                  <value.icon className="size-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-sm font-medium text-muted leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
           <div className="rounded-[4rem] bg-foreground p-12 text-center text-white lg:p-20 shadow-2xl">
              <h2 className="text-4xl font-extrabold sm:text-6xl">Ready to join us?</h2>
              <p className="mx-auto mt-8 max-w-xl text-xl font-medium text-white/60">
                Experience the calm of a perfectly organized inbox.
              </p>
              <div className="mt-12">
                 <Link href="/contact">
                   <Button size="lg" className="h-16 rounded-full bg-accent px-10 text-xl font-bold text-white hover:bg-accent/90">
                      Start Your Journey
                   </Button>
                 </Link>
              </div>
           </div>
        </div>
      </section>
    </main>
  );
}