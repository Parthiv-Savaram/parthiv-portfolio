"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useSpring } from "framer-motion";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { Footer } from "@/components/ui/Footer";
import { Loader } from "@/components/ui/Loader";
import { Navigation } from "@/components/ui/Navigation";

const AmbientStage = dynamic(
  () => import("@/components/ui/AmbientStage").then((module) => module.AmbientStage),
  { ssr: false }
);

export function PortfolioPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <>
      <Loader />
      <motion.div
        className="fixed left-0 top-0 z-[110] h-px w-full origin-left bg-gradient-to-r from-cyan via-mint to-iris"
        style={{ scaleX }}
      />
      <AmbientStage />
      <Navigation />
      <main className="relative z-10 overflow-hidden">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ShowcaseSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
