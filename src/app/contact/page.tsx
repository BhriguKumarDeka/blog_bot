import { MailCheck, MessageSquare, Send, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <main className="overflow-hidden">
      <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <AnimatedSection className="space-y-8" delay={0.05}>
            <div className="inline-flex items-center rounded-full bg-accent-light px-4 py-1.5 text-sm font-bold text-accent">
              <Sparkles className="mr-2 size-4" /> Get in touch
            </div>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-foreground sm:text-7xl">
              Let&apos;s start a <br /><span className="text-accent">conversation.</span>
            </h1>
            <p className="max-w-lg text-xl font-medium text-muted leading-relaxed">
              Have questions about how Organize Email can transform your workflow? Our team is here to help you find focus.
            </p>
            
            <div className="space-y-6 pt-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-light text-accent">
                  <MailCheck className="size-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-accent">Email Us</h3>
                  <p className="text-lg font-bold text-foreground">hello@organizeemail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-light text-accent">
                  <MessageSquare className="size-6" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-accent">Support</h3>
                  <p className="text-lg font-bold text-foreground">support@organizeemail.com</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="relative" delay={0.15}>
            <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-accent/5 blur-3xl" />
            <div className="rounded-[3rem] border border-accent-light bg-white p-8 shadow-2xl sm:p-12">
              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Name</label>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Email</label>
                    <input 
                      type="email" 
                      placeholder="hello@example.com" 
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Subject</label>
                  <input 
                    type="text" 
                    placeholder="How can we help?" 
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Message</label>
                  <textarea 
                    placeholder="Tell us more about your needs..." 
                    rows={4}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                  ></textarea>
                </div>
                <Button size="lg" className="h-14 w-full rounded-2xl bg-accent text-lg font-bold text-white hover:bg-accent/90">
                  <Send className="mr-2 size-5" /> Send Message
                </Button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
