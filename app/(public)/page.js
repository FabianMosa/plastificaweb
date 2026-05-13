import { CtaStripSection } from "@/components/ui/cta_strip_section";
import { GallerySection } from "@/components/ui/gallery_section";
import { HeroSection } from "@/components/ui/hero_section";
import { InquirySection } from "@/components/ui/inquiry_section";
import { ServicesSection } from "@/components/ui/services_section";
import { SizeLimitsSection } from "@/components/ui/size_limits_section";

/**
 * Landing informativa: hero, servicios, galería ilustrativa, tamaños y CTAs WhatsApp.
 * @returns {import("react").ReactElement}
 */
export default function home_page() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <SizeLimitsSection />
      <InquirySection />
      <CtaStripSection />
    </main>
  );
}
