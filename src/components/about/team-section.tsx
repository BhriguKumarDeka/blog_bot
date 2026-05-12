import { Users, Globe, ExternalLink } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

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

export function TeamSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <AnimatedSection className="mb-20 text-center">
         <h2 className="text-4xl font-extrabold text-foreground sm:text-6xl">Meet the Team</h2>
         <p className="mt-6 text-xl font-medium text-muted max-w-2xl mx-auto">
            The engineers and visionaries dedicated to making your inbox a place of focus.
         </p>
      </AnimatedSection>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <AnimatedSection key={member.name} className="flex flex-col items-center text-center group bg-white rounded-[3rem] p-8 shadow-xl shadow-accent/5 border border-accent-light/50 transition-all hover:shadow-2xl hover:-translate-y-1" delay={0.1 * i}>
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
  );
}
