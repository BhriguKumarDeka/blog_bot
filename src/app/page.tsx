import Image from "next/image";
import Link from "next/link";
import { Check, MailCheck, MousePointer2, Pin, ShieldCheck, Sparkles, Workflow, TimerReset, Plus, ListFilter } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { BlogCard } from "@/components/blog/blog-card";
import { Button } from "@/components/ui/button";
import { getFeaturedPosts } from "@/lib/blog";

const faqs = [
  {
    q: "How does the unsubscribe feature work?",
    a: "Organize Email identifies promotional lists and newsletters, allowing you to unsubscribe from them in a single tap through secure, official API integrations.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We use industry-standard encryption and official OAuth protocols. Your data is never stored on our servers; we only provide the interface to manage your existing inbox.",
  },
  {
    q: "Does it work with Gmail and Outlook?",
    a: "Absolutely. Organize Email is designed to work seamlessly with major email providers while providing a unified, clean interface.",
  },
];

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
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
            <Link href="/contact">
              <Button size="lg" className="h-14 rounded-full bg-accent px-8 text-lg font-bold hover:bg-accent/90">
                Start Free
              </Button>
            </Link>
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

      {/* Product Screenshots Parallel Grid */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-extrabold text-foreground sm:text-6xl">Product Screenshots</h2>
          <p className="mt-6 text-xl font-medium text-muted">Explore the re-designed Organize Email experience.</p>
        </div>
        
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 lg:gap-16">
          {/* Column 1: Drag & Pin */}
          <AnimatedSection className="flex flex-col items-center text-center" delay={0.1}>
             <div className="mb-10 min-h-[140px]">
                <h3 className="text-3xl font-extrabold text-foreground">Drag & Pin <br /><span className="text-accent">Important</span></h3>
                <p className="mt-4 text-sm font-medium text-muted">Pin your important categories at the top for quick access.</p>
             </div>
             <div className="relative w-full max-w-[280px] overflow-hidden rounded-[2.5rem] border-[8px] border-white bg-accent-light p-5 shadow-xl">
                <div className="mb-6 flex items-center justify-between opacity-30">
                   <span className="text-[10px] font-bold">9:34</span>
                   <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-foreground" />
                      <div className="h-2 w-2 rounded-full bg-foreground" />
                   </div>
                </div>
                <div className="space-y-3">
                   <div className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm">
                      <div className="flex items-center gap-2">
                         <div className="h-6 w-6 rounded-lg bg-accent-light flex items-center justify-center text-accent">
                            <MailCheck className="size-3" />
                         </div>
                         <span className="text-xs font-bold">Primary</span>
                      </div>
                      <Pin className="size-3 text-accent fill-accent" />
                   </div>
                   <div className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm">
                      <div className="flex items-center gap-2">
                         <div className="h-6 w-6 rounded-lg bg-accent-light flex items-center justify-center text-accent">
                            <ListFilter className="size-3" />
                         </div>
                         <span className="text-xs font-bold">Social</span>
                      </div>
                      <Pin className="size-3 text-muted/20 rotate-180" />
                   </div>
                   <div className="relative flex items-center justify-between rounded-xl border-2 border-accent bg-accent/5 p-3 shadow-sm">
                      <div className="flex items-center gap-2">
                         <div className="h-6 w-6 rounded-lg bg-accent flex items-center justify-center text-white">
                            <Pin className="size-3" />
                         </div>
                         <span className="text-xs font-bold text-accent">Promotions</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                         <div className="h-0.5 w-3 bg-accent/30" />
                         <div className="h-0.5 w-3 bg-accent/30" />
                      </div>
                      <div className="absolute -left-4 top-1/2 -translate-y-1/2">
                         <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg">
                            <MousePointer2 className="size-4 text-accent fill-accent" />
                         </div>
                      </div>
                   </div>
                   <div className="h-24 rounded-2xl border-2 border-dashed border-accent/20" />
                </div>
             </div>
          </AnimatedSection>

          {/* Column 2: Mail Thread */}
          <AnimatedSection className="flex flex-col items-center text-center" delay={0.2}>
             <div className="mb-10 min-h-[140px]">
                <h3 className="text-3xl font-extrabold text-foreground">Re-designed <br /><span className="text-accent">Mail Thread</span></h3>
                <p className="mt-4 text-sm font-medium text-muted">Same conversation. Now clear, clean and easy to follow.</p>
             </div>
             <div className="relative w-full max-w-[280px] overflow-hidden rounded-[2.5rem] border-[8px] border-accent-light bg-white p-5 shadow-xl">
                <div className="mb-6 flex items-center justify-between opacity-30">
                   <span className="text-[10px] font-bold">9:30</span>
                   <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-foreground" />
                   </div>
                </div>
                <div className="flex items-center gap-3 mb-6">
                   <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs">G</div>
                   <div className="text-left">
                      <h4 className="text-[10px] font-bold">API OAuth Dev Verification</h4>
                      <p className="text-[8px] text-muted">To: developer-support@google.com</p>
                   </div>
                </div>
                <div className="flex gap-1.5 mb-6">
                   <span className="rounded-full bg-accent px-2 py-0.5 text-[8px] font-bold text-white">All 6</span>
                   <span className="rounded-full border border-slate-100 px-2 py-0.5 text-[8px] font-bold text-muted">Sent 1</span>
                </div>
                <div className="space-y-2">
                   {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex gap-2">
                         <div className="h-1.5 w-1.5 rounded-full bg-accent mt-2" />
                         <div className="flex-1 rounded-lg bg-slate-50 p-2">
                            <div className="h-1.5 w-12 bg-slate-200 rounded-full mb-1" />
                            <div className="h-1 w-20 bg-slate-100 rounded-full" />
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </AnimatedSection>

          {/* Column 3: Label List */}
          <AnimatedSection className="flex flex-col items-center text-center" delay={0.3}>
             <div className="mb-10 min-h-[140px]">
                <h3 className="text-3xl font-extrabold text-foreground">Create a <br /><span className="text-accent">label list</span></h3>
                <p className="mt-4 text-sm font-medium text-muted">Create and manage labels to keep your inbox organized.</p>
             </div>
             <div className="relative w-full max-w-[280px] overflow-hidden rounded-[2.5rem] border-[8px] border-white bg-white p-5 shadow-xl">
                <div className="mb-6 flex items-center justify-between opacity-30">
                   <span className="text-[10px] font-bold">9:36</span>
                   <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-foreground" />
                   </div>
                </div>
                <div className="flex items-center justify-between mb-6">
                   <div className="flex items-center gap-2 text-left">
                      <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs">VK</div>
                      <div>
                         <h4 className="text-[10px] font-bold">Vivek Kumar</h4>
                         <p className="text-[8px] text-muted leading-none">kr.vivekumar8@gmail.com</p>
                      </div>
                   </div>
                   <Pin className="size-3 text-muted rotate-45" />
                </div>
                <div className="mb-4 rounded-lg bg-slate-50 p-3 text-[10px] font-bold text-muted flex items-center gap-2">
                   <Plus className="size-3" /> Add account
                </div>
                <div className="rounded-xl border border-slate-100 p-1">
                   <div className="flex items-center justify-between rounded-lg bg-accent-light p-2 mb-2">
                      <div className="flex items-center gap-2">
                         <Pin className="size-3 text-accent fill-accent" />
                         <span className="text-[10px] font-bold">Labels</span>
                      </div>
                      <Pin className="size-3 text-accent rotate-180" />
                   </div>
                   <div className="space-y-3 p-1">
                      {["Unwanted", "Study", "Company", "Resume"].map((label) => (
                         <div key={label} className="flex items-center justify-between text-[9px] font-medium text-muted">
                            <div className="flex items-center gap-2">
                               <Pin className="size-2.5" />
                               {label}
                            </div>
                            <Pin className="size-2.5 -rotate-90" />
                         </div>
                      ))}
                   </div>
                </div>
             </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-foreground py-24 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-16 text-3xl font-extrabold sm:text-5xl">How it works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { step: 1, title: "Connect your inbox", text: "Connect your inbox and define team rules." },
              { step: 2, title: "Triage & Prioritize", text: "Organize Email triages and prioritizes every thread." },
              { step: 3, title: "Move to Action", text: "Move tasks to action boards and track progress." },
            ].map((item) => (
              <div key={item.step} className="rounded-3xl bg-[#111] p-10 border border-white/5 hover:border-accent/30 transition-all group">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Step {item.step}</p>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-sm font-medium text-white/50 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What people are saying */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-16 text-3xl font-extrabold text-foreground sm:text-5xl text-center">What people are saying</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Cut our inbox noise by half in one week.",
              "Our team alignment improved immediately.",
              "The triage flow feels like hiring an ops assistant."
            ].map((quote, i) => (
              <blockquote key={i} className="rounded-3xl bg-accent-light/50 p-10 text-lg font-bold text-foreground italic border border-accent-light">
                &quot;{quote}&quot;
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-accent-light/20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-16 text-center text-3xl font-extrabold text-foreground sm:text-5xl">FAQ</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details key={item.q} className="group rounded-3xl border border-accent-light bg-white p-8 shadow-sm transition-all open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-bold text-foreground">
                  {item.q}
                  <span className="transition-transform group-open:rotate-180 text-accent">↓</span>
                </summary>
                <p className="mt-4 text-base font-medium text-muted leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-24 bg-accent-light/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
           <div className="relative rounded-[4rem] bg-accent-light p-12 text-center lg:p-24 overflow-hidden border border-accent/10">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                 <div className="flex gap-4">
                    <div className="h-16 w-16 rounded-full border-[6px] border-accent" />
                    <div className="h-16 w-16 rounded-2xl border-[6px] border-accent rotate-12" />
                 </div>
              </div>
              
              <div className="relative z-10">
                 <h2 className="text-4xl font-extrabold text-foreground sm:text-7xl">
                    Take control of <br />
                    your inbox today ✨
                 </h2>
                 <p className="mx-auto mt-8 max-w-xl text-xl font-medium text-muted leading-relaxed">
                    Save time, reduce clutter, and make email stress-free again.
                 </p>
                 
                 <div className="mt-12 flex flex-wrap justify-center gap-4">
                    <Link href="/contact">
                       <Button size="lg" className="h-16 rounded-2xl bg-white px-10 text-xl font-bold text-foreground shadow-sm hover:bg-slate-50 transition-colors">
                          Start Free Trial
                       </Button>
                    </Link>
                 </div>
                 
                 <div className="mt-16 flex items-center justify-center gap-12">
                    <div className="flex flex-col items-center gap-3">
                       <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-100">
                          <Check className="size-8 text-accent" />
                       </div>
                       <span className="text-xs font-black uppercase tracking-widest text-muted">Safe</span>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                       <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-100">
                          <ShieldCheck className="size-8 text-accent" />
                       </div>
                       <span className="text-xs font-black uppercase tracking-widest text-muted">Secure</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-foreground">From the blog</h2>
            <p className="mt-2 text-accent font-bold">Tips on productivity and inbox zero.</p>
          </div>
          <Link href="/blog" className="rounded-full bg-accent-light px-6 py-2 text-sm font-bold text-accent hover:bg-accent/10">
            View all
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
