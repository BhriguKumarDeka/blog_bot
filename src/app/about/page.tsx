import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  Layers3,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Organize Email's mission, product vision, and the team building AI-powered email management tools.",
};

const overviewCards = [
  {
    icon: Bot,
    title: "AI-powered organization",
    description:
      "Intelligently clean and manage emails across Gmail, Outlook, and other providers with neural triage.",
  },
  {
    icon: Workflow,
    title: "Smart automation",
    description:
      "Automatically categorize promotions, newsletters, and unread emails with adaptive rules.",
  },
  {
    icon: Layers3,
    title: "Multi-provider",
    description:
      "Works seamlessly with all major email platforms for a unified, clean inbox experience.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-first",
    description:
      "Your data security is our priority. We use official OAuth protocols and never store your credentials.",
  },
];

const teamMembers = [
  {
    name: "Vivek Kumar",
    role: "Core Developer",
    description: "Builds core product surfaces with an eye for speed and implementation.",
    initials: "VK",
  },
  {
    name: "Aman Singh",
    role: "Full Stack Engineer",
    description: "Owns end-to-end product delivery and automated workflows.",
    initials: "AS",
  },
  {
    name: "MH Niveda",
    role: "QA & Reliability",
    description: "Ensures the experience stays consistent and responsive as we scale.",
    initials: "MN",
  },
  {
    name: "Vinayak Iyer",
    role: "Product Advisor",
    description: "Strategic perspective that keeps the roadmap grounded and useful.",
    initials: "VI",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative z-10 text-center">
          <AnimatedSection delay={0.05} className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-800 dark:bg-blue-950/50 dark:text-blue-400">
            <Sparkles className="size-4" /> About the vision
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="mt-8 text-5xl font-black tracking-tight text-slate-950 sm:text-7xl dark:text-slate-50">
              Simplifying email with <br />
              <span className="text-blue-600">AI automation.</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="mx-auto mt-8 max-w-3xl">
            <p className="text-xl leading-relaxed text-slate-900/60 dark:text-slate-400">
              Organize Email is built for people who want less noise and more focus. We&apos;re redesigning the way you interact with your inbox from the ground up.
            </p>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.2} className="mt-20 grid gap-8 sm:grid-cols-3">
          {[
            { label: "Mission", value: "Reduce inbox noise", text: "Help teams focus on the work that matters without context switching." },
            { label: "Vision", value: "AI-native flow", text: "Automation that extends beyond management into productivity systems." },
            { label: "Trust", value: "Premium Privacy", text: "Secure-by-design architecture that puts you in control of your data." }
          ].map((item) => (
            <div key={item.label} className="rounded-[2.5rem] border border-slate-100 bg-white p-8 dark:border-slate-900/20 dark:bg-slate-950/20">
              <p className="text-xs font-black uppercase tracking-widest text-blue-600">{item.label}</p>
              <h3 className="mt-4 text-xl font-black text-slate-950 dark:text-slate-50">{item.value}</h3>
              <p className="mt-4 text-sm text-slate-900/60 dark:text-slate-400">{item.text}</p>
            </div>
          ))}
        </AnimatedSection>
      </section>

      {/* Overview Cards */}
      <section className="bg-slate-50/50 py-24 dark:bg-slate-950/20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-black text-slate-950 dark:text-slate-50 sm:text-5xl">Building for calm.</h2>
            <p className="mt-6 max-w-2xl text-lg text-slate-900/60 dark:text-slate-400">
              The product is designed as a premium productivity layer for people who want fewer decisions and cleaner inboxes.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {overviewCards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="group rounded-[2rem] bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900/10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white group-hover:scale-110 transition-transform">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-900/60 dark:text-slate-400">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-black text-slate-950 dark:text-slate-50 sm:text-5xl">Meet the team</h2>
            <p className="mt-4 text-blue-600">Focused builders obsessed with product quality.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-950 text-2xl font-black text-white">
                  {member.initials}
                </div>
                <h3 className="text-xl font-black text-slate-950 dark:text-slate-50">{member.name}</h3>
                <p className="mt-1 text-sm font-bold text-blue-600">{member.role}</p>
                <p className="mt-4 text-sm text-slate-900/60 dark:text-slate-400">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="rounded-[3rem] bg-blue-600 p-12 text-center text-white lg:p-20">
          <h2 className="text-4xl font-black sm:text-6xl">Ready to fix your inbox?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-blue-100">
            Join thousands of professionals who have reclaimed their attention from the noise.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="h-14 rounded-full bg-white px-8 text-lg font-bold text-blue-600 hover:bg-blue-50">
                Get Started Free
              </Button>
            </Link>
            <Link href="/blog">
              <Button size="lg" variant="outline" className="h-14 rounded-full border-white text-white hover:bg-white/10">
                Read the blog
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}