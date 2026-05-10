import Image from "next/image";
import Link from "next/link";
import { Check, Download, MailCheck, Sparkles, TimerReset, Workflow } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { BlogCard } from "@/components/blog/blog-card";
import { Button } from "@/components/ui/button";
import { getFeaturedPosts } from "@/lib/blog";

const faqs = [
  {
    q: "Can we deploy this for a team?",
    a: "Yes. MailPilot supports personal and team workflows with a scalable architecture.",
  },
  {
    q: "Will AI-generated blogs be supported?",
    a: "Yes. The blog layer is content-source agnostic and ready for API/CMS integration.",
  },
  {
    q: "Does it work on mobile?",
    a: "The website and product flows are mobile-first and fully responsive.",
  },
];

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  return (
    <main>
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-24">
        <AnimatedSection className="space-y-8" delay={0.05}>
          <p className="inline-flex items-center rounded-full border border-zinc-300 bg-white/80 px-4 py-1 text-sm font-medium text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200">
            <Sparkles className="mr-2 size-4" /> Email productivity for modern teams
          </p>
          <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Turn inbox overload into focused execution.
          </h1>
          <p className="max-w-lg text-lg text-zinc-800 dark:text-zinc-200">
            MailPilot organizes email, prioritizes what matters, and gives you clean workflows so work
            moves without constant inbox checking.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#download">
              <Button size="lg">Start Free</Button>
            </Link>
            <Link href="/blog">
              <Button size="lg" variant="outline">
                Explore Blog
              </Button>
            </Link>
          </div>
          <div className="grid max-w-lg grid-cols-2 gap-4 text-sm text-zinc-800 dark:text-zinc-200">
            <p className="flex items-center gap-2"><Check className="size-4" /> Setup in under 5 minutes</p>
            <p className="flex items-center gap-2"><Check className="size-4" /> Works with existing email</p>
          </div>
        </AnimatedSection>

        <AnimatedSection className="relative" delay={0.15}>
          <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-emerald-400/15 to-orange-300/20 blur-2xl" />
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
            <Image
              src="/screenshots/screen-1.svg"
              alt="MailPilot dashboard preview"
              width={1200}
              height={750}
              priority
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </AnimatedSection>
      </section>

      <AnimatedSection className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" delay={0.1}>
        <div className="mb-8">
          <h2 className="text-3xl font-semibold tracking-tight">Features built for calm execution</h2>
          <p className="mt-2 max-w-2xl text-zinc-800 dark:text-zinc-200">
            Designed for founders, operators, and teams who need speed without communication noise.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 transition-transform hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900">
            <MailCheck className="mb-4 size-6" />
            <h3 className="text-xl font-semibold">Smart Triage</h3>
            <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
              Sort messages into action, delegate, and archive lanes automatically.
            </p>
          </article>
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 transition-transform hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900">
            <Workflow className="mb-4 size-6" />
            <h3 className="text-xl font-semibold">Workflow Routing</h3>
            <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
              Convert key threads into structured tasks for faster team movement.
            </p>
          </article>
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 transition-transform hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900">
            <TimerReset className="mb-4 size-6" />
            <h3 className="text-xl font-semibold">Focus Windows</h3>
            <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
              Protect deep work with response windows and clear communication expectations.
            </p>
          </article>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" delay={0.15}>
        <h2 className="mb-6 text-3xl font-semibold tracking-tight">Screenshots</h2>
        <div className="flex w-full flex-col items-center gap-6">
          {["/screenshots/screen-1.svg", "/screenshots/screen-2.svg", "/screenshots/screen-3.svg"].map((src) => (
            <div
              key={src}
              className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              style={{ maxWidth: 980 }}
            >
              <Image src={src} alt="Product screenshot" width={1200} height={1600} className="h-[720px] w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" delay={0.2}>
        <h2 className="mb-8 text-3xl font-semibold tracking-tight">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            "Connect your inbox and define team rules.",
            "MailPilot triages and prioritizes every thread.",
            "Move tasks to action boards and track progress.",
          ].map((step, index) => (
            <li key={step} className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
              <p className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Step {index + 1}</p>
              <p className="text-base font-medium text-zinc-900 dark:text-zinc-100">{step}</p>
            </li>
          ))}
        </ol>
      </AnimatedSection>

      <AnimatedSection id="download" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8" delay={0.2}>
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Download and get started</h2>
          <p className="mt-3 max-w-2xl text-zinc-800 dark:text-zinc-200">
            Install MailPilot for your workflow. App Store and Play Store rollout is available via waitlist.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact">
              <Button>Join the waitlist</Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" delay={0.25}>
        <h2 className="mb-6 text-3xl font-semibold tracking-tight">What people are saying</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {["Cut our inbox noise by half in one week.", "Our team alignment improved immediately.", "The triage flow feels like hiring an ops assistant."].map((quote) => (
            <blockquote key={quote} className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-800 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
              &quot;{quote}&quot;
            </blockquote>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" delay={0.3}>
        <h2 className="mb-8 text-3xl font-semibold tracking-tight">FAQ</h2>
        <div className="space-y-3">
          {faqs.map((item) => (
            <details key={item.q} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm open:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:open:bg-zinc-900">
              <summary className="cursor-pointer list-none text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {item.q}
              </summary>
              <p className="mt-3 text-sm text-zinc-800 dark:text-zinc-200">{item.a}</p>
            </details>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" delay={0.35}>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-tight">From the blog</h2>
          <Link href="/blog" className="text-sm font-semibold hover:underline">
            View all posts
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </AnimatedSection>
    </main>
  );
}
