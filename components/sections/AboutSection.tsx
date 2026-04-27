"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { credentials, processItems } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={ref} id="about" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Profile"
            title="A data-minded creator with a professional web design standard."
            text="I combine data analysis, technology, and web design to create digital experiences that look polished, communicate clearly, and support real business conversations."
          />
          <Reveal delay={0.12} className="mt-8 text-pretty text-base leading-8 text-white/[0.58]">
            My background as a final-year Data Analysis student helps me think beyond surface visuals.
            I design websites around evidence, clarity, structure, and the actions a visitor should
            take next.
          </Reveal>
        </div>

        <motion.div style={{ y }} className="space-y-5">
          <Reveal className="glass rounded-[34px] p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {credentials.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-[24px] border border-white/[0.08] bg-ink/[0.45] p-5">
                    <Icon className="mb-5 h-5 w-5 text-mint" />
                    <p className="text-xs uppercase tracking-[0.24em] text-white/[0.38]">{item.label}</p>
                    <p className="mt-3 text-sm font-medium leading-6 text-white">{item.value}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {processItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <motion.article
                    className="luxury-line h-full rounded-[28px] bg-white/[0.045] p-6 backdrop-blur-xl"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 240, damping: 22 }}
                  >
                    <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-cyan/[0.12] text-cyan">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/[0.56]">{item.text}</p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
