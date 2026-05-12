import { MailCheck, MousePointer2, Pin, ListFilter, Plus } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

export function ScreenshotsGrid() {
  return (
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
  );
}
