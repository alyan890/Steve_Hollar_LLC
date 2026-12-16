import ScrollVideoHero from "@/components/ScrollVideoHero";
import ServicesStrip from "@/components/ServicesStrip";
import AboutTeaser from "@/components/AboutTeaser";
import BBBAccreditation from "@/components/BBBAccreditation";
import GalleryPreview from "@/components/GalleryPreview";
import AreasStrip from "@/components/AreasStrip";
import TestimonialsPreview from "@/components/TestimonialsPreview";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <main>
      <ScrollVideoHero />
      <ServicesStrip />
      <AboutTeaser />
      <BBBAccreditation />
      <GalleryPreview />
      <TestimonialsPreview />
      <AreasStrip />
      <CtaBand />
    </main>
  );
}
