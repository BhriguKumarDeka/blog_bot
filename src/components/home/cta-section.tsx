import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
         {/* The 'center one' is now darker with a prominent box shadow */}
         <div className="relative rounded-[4rem] bg-[#d9e8df] p-12 text-center lg:p-24 overflow-hidden border border-accent/20 shadow-2xl">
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
                  <a href="https://play.google.com/store/apps/details?id=com.codeSmithLabs.organizeemail" target="_blank" rel="noreferrer">
                     <Button size="lg" className="h-16 rounded-2xl bg-white px-10 text-xl font-bold text-foreground shadow-sm hover:bg-slate-50 transition-colors border border-slate-100">
                        Download App
                     </Button>
                  </a>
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
  );
}
