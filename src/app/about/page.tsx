import { AboutHero } from "@/components/about/about-hero";
import { MissionSection } from "@/components/about/mission-section";
import { TeamSection } from "@/components/about/team-section";
import { ValuesSection } from "@/components/about/values-section";

export default function About() {
  return (
    <main className="overflow-hidden">
      <AboutHero />
      <MissionSection />
      <TeamSection />
      <ValuesSection />
    </main>
  );
}