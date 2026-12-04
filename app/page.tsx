import { Suspense } from "react";
import { connection } from "next/server";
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

async function DynamicMediaSections() {
  await connection();
  const manifest = await getMediaManifest();

  return (
    <>
      <HeroSection images={manifest.heroImages} />
      <AboutSection image={manifest.aboutImage} />
      <ServicesSection />
      <ProjectGallery items={manifest.galleryItems} />
      <VideoShowcase videos={manifest.showcaseVideos} />
    </>
  );
}

function DefaultMediaSections() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectGallery />
      <VideoShowcase />
    </>
  );
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<DefaultMediaSections />}>
          <DynamicMediaSections />
        </Suspense>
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
