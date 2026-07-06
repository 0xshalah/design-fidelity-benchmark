import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { LogoCloud } from "@/sections/LogoCloud";
import { Features } from "@/sections/Features";
import { Testimonials } from "@/sections/Testimonials";
import { Pricing } from "@/sections/Pricing";
import { CtaSection } from "@/sections/CtaSection";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoCloud />
        <Features />
        <Testimonials />
        <Pricing />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
