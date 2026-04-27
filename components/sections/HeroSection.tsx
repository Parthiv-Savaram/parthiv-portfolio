"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { useRef } from "react";
import { contactEmail, proofPoints } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((module) => module.HeroScene),
  {
    ssr: false,
    loading: () => <div className="h-full w-full animate-pulse rounded-full bg-white/[0.04]" />
  }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const opacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] items-center px-6 pb-16 pt-32 sm:pt-36 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div style={{ y: textY, opacity }} className="relative z-10 max-w-3xl">
          <motion.div
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/[0.12] bg-white/[0.055] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/[0.72] backdrop-blur-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
            </span>
            Available for premium website projects
          </motion.div>

          <motion.h1
            className="text-balance text-5xl font-semibold leading-[0.96] text-white sm:text-6xl lg:text-7xl xl:text-[5.8rem]"
            initial={{ opacity: 0, y: 42, filter: "blur(16px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.98, delay: 1.58, ease: [0.22, 1, 0.36, 1] }}
          >
            Designing Digital Experiences at the Highest Standard
          </motion.h1>

          <motion.p
            className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-white/[0.68] sm:text-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 1.82, ease: [0.22, 1, 0.36, 1] }}
          >
            Final-year Data Analysis student at the University of Messina, creating modern,
            intelligent, and visually stunning websites.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 2.04, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticButton href="#work">
              View Work
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              Contact Me
              <Mail className="h-4 w-4 transition group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>

          <motion.div
            className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {proofPoints.map((point) => (
              <div key={point.label} className="rounded-2xl border border-white/[0.10] bg-white/[0.045] p-4 backdrop-blur-xl">
                <p className="text-lg font-semibold text-white">{point.value}</p>
                <p className="mt-1 text-xs leading-5 text-white/[0.48]">{point.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.a
            href={`mailto:${contactEmail}`}
            className="mt-7 inline-block break-all text-sm text-white/[0.46] transition hover:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 2.35 }}
          >
            {contactEmail}
          </motion.a>
        </motion.div>

        <motion.div
          style={{ y: sceneY }}
          className="relative min-h-[440px] sm:min-h-[570px] lg:min-h-[720px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-6 rounded-full border border-white/[0.10] opacity-45" />
          <div className="absolute inset-16 animate-orbit rounded-full border border-cyan/[0.20]" />
          <HeroScene />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-[0.28em] text-white/[0.42] transition hover:text-white md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.7 }}
      >
        Scroll
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
