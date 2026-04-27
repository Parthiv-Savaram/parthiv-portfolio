"use client";

import { motion } from "framer-motion";
import { marqueeItems, skillItems } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SkillsSection() {
  return (
    <section id="skills" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Expertise"
          title="Analysis, design, development, and motion working as one system."
          text="The site should not only look expensive. It should explain value quickly, feel effortless to use, and guide visitors toward the right next step."
          align="center"
        />

        <Reveal delay={0.12} className="mt-12 overflow-hidden rounded-full border border-white/[0.10] bg-white/[0.04] py-4 backdrop-blur-xl">
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap text-sm uppercase tracking-[0.24em] text-white/[0.52]">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-8">
                {item}
                <span className="h-1.5 w-1.5 rounded-full bg-cyan/[0.70]" />
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <motion.article
                  className="group luxury-line relative h-full overflow-hidden rounded-[30px] bg-white/[0.045] p-7 backdrop-blur-xl"
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                >
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cyan/[0.10] to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                  <div className="relative mb-8 flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.075] text-cyan ring-1 ring-white/[0.08]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs text-white/[0.28]">0{index + 1}</span>
                  </div>
                  <h3 className="relative text-xl font-semibold text-white">{item.title}</h3>
                  <p className="relative mt-4 text-sm leading-7 text-white/[0.56]">{item.description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
