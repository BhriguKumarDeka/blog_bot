import { getFeaturedPosts } from "@/lib/blog";
import { HeroSection } from "@/components/home/hero-section";
import { ScreenshotsGrid } from "@/components/home/screenshots-grid";
import { HowItWorks } from "@/components/home/how-it-works";
import { FeaturesSection } from "@/components/home/features-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FAQSection } from "@/components/home/faq-section";
import { CTASection } from "@/components/home/cta-section";
import { HomeBlogSection } from "@/components/home/blog-section";

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  return (
    <main className="overflow-hidden">
      <HeroSection />
      <ScreenshotsGrid />
      <HowItWorks />
      <FeaturesSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <HomeBlogSection posts={featuredPosts} />
    </main>
  );
}
