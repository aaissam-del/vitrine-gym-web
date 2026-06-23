import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Coaches } from "@/components/sections/Coaches";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Programs } from "@/components/sections/Programs";
import { Schedule } from "@/components/sections/Schedule";
import { Testimonials } from "@/components/sections/Testimonials";
import { BackToTop } from "@/components/ui/BackToTop";

/**
 * Home page assembling all major sections.
 */
export default function HomePage() {
  return (
    <div className="bg-[var(--bg-dark)]">
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Pricing />
        <Gallery />
        <Coaches />
        <Schedule />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
