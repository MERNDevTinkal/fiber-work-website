import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ServicesSection } from "@/components/services-section";
import { ProjectGallery } from "@/components/project-gallery";
import { VideoShowcase } from "@/components/video-showcase";
import { ProcessSection } from "@/components/process-section";
import { FaqSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { ChatbotWidget } from "@/components/chatbot/chatbot-widget";
import { getMediaManifest } from "@/lib/media-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const manifest = await getMediaManifest();
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection images={manifest.heroImages} />
        <AboutSection image={manifest.aboutImage} />
        <ServicesSection />
        <ProjectGallery items={manifest.galleryItems} />
        <VideoShowcase videos={manifest.showcaseVideos} />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileContactBar />
      <ChatbotWidget />
    </div>
  );
}
