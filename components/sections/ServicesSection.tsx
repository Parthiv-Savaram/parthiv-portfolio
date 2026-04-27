"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useRef } from "react";
import { serviceItems } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={ref} id="services" className="relative px-6 py-24 sm:py-32">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-28 h-96 bg-[linear-gradient(110deg,transparent,rgba(103,232,249,0.08),rgba(182,243,109,0.045),transparent)] blur-3xl"
        style={{ y: backgroundY }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Services"
              title="Premium digital work for personal brands and serious businesses."
              text="Each service is structured to make you look credible, explain your offer, and convert attention into a clear contact opportunity."
            />
            <Reveal delay={0.12} className="mt-8 rounded-[28px] border border-white/[0.10] bg-white/[0.04] p-6 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-mint" />
                <p className="text-sm leading-7 text-white/[0.60]">
                  Built with clean components, responsive sections, smooth animation, and performance-aware
                  3D so the design feels premium without becoming heavy.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4">
            {serviceItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <motion.article
                    className="group luxury-line grid gap-5 rounded-[30px] bg-obsidian/[0.70] p-6 backdrop-blur-2xl sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-7"
                    whileHover={{ x: 8 }}
                    transition={{ type: "spring", stiffness: 260, damping: 25 }}
                  >
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/[0.07] text-cyan ring-1 ring-white/[0.08]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/[0.56]">{item.description}</p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.22em] text-white/[0.28] transition group-hover:text-mint">
                      Project
                    </span>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
