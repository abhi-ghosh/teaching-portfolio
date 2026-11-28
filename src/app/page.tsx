import { siteData } from "@/data";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { IntroVideo } from "@/components/intro-video";
import { TeachingShowcase } from "@/components/teaching-showcase";
import { LessonPlans } from "@/components/lesson-plans";
import { Credentials } from "@/components/credentials";
import { TeachingApproach } from "@/components/teaching-approach";
import { Projects } from "@/components/projects";
import { ExperienceSection } from "@/components/experience-section";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-page text-copy">
      <a
        className="absolute left-4 top-2 z-100 translate-y-[150%] rounded-md bg-copy px-3 py-2 text-xs font-bold text-page transition-transform focus:translate-y-0"
        href="#main-content"
      >
        {siteData.ui.skipToContent}
      </a>
      <SiteHeader />
      <Hero />
      <IntroVideo />
      <TeachingShowcase />
      <LessonPlans />
      <Credentials />
      <TeachingApproach />
      <Projects />
      <ExperienceSection />
      <Contact />
      <Footer />
    </main>
  );
}
