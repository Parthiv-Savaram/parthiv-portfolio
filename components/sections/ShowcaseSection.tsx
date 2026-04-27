"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectItems } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const accentMap: Record<string, string> = {
  cyan: "from-cyan/[0.20] to-cyan/[0.05] text-cyan border-cyan/[0.20]",
  iris: "from-iris/[0.20] to-iris/[0.05] text-iris border-iris/[0.20]",
  mint: "from-mint/[0.20] to-mint/[0.05] text-mint border-mint/[0.20]",
  champagne: "from-champagne/[0.20] to-champagne/[0.05] text-champagne border-champagne/[0.20]"
};

export function ShowcaseSection() {
  return (
    <section id="work" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Showcase"
          title="Placeholder case studies designed to feel like real premium work."
          text="The cards are ready for live projects later: each one has a business angle, outcome statement, stack notes, and motion-rich presentation."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projectItems.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.07}>
              <motion.article
                className="group luxury-line relative min-h-[430px] overflow-hidden rounded-[34px] bg-white/[0.045] p-6 shadow-panel backdrop-blur-xl sm:p-8"
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(103,232,249,0.12),transparent_18rem),radial-gradient(circle_at_80%_80%,rgba(182,243,109,0.08),transparent_20rem)] opacity-65 transition duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-6 top-6 h-48 overflow-hidden rounded-[28px] border border-white/[0.08] bg-ink/[0.70]">
                  <div className="grid-field absolute inset-0 opacity-45" />
                  <motion.div
                    className={`absolute left-8 top-8 h-24 w-44 rounded-[24px] border bg-gradient-to-br ${accentMap[project.accent]} shadow-glow backdrop-blur-xl`}
                    animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
                  />
                  <motion.div
                    className="absolute bottom-8 right-8 h-28 w-52 rounded-[28px] border border-white/[0.10] bg-white/[0.075] backdrop-blur-xl"
                    animate={{ y: [0, 12, 0], rotate: [0, -1.2, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.25 }}
                  />
                  <div className="absolute bottom-7 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/[0.24] to-transparent" />
                </div>

                <div className="relative flex h-full min-h-[370px] flex-col justify-end pt-56">
                  <div className="mb-5 flex items-center justify-between gap-5">
                    <span className="rounded-full border border-white/[0.10] bg-white/[0.06] px-4 py-2 text-xs uppercase tracking-[0.18em] text-cyan">
                      {project.category}
                    </span>
                    <span className="text-sm text-mint">{project.result}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white sm:text-3xl">{project.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/[0.58]">{project.summary}</p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-xs text-white/[0.60]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      aria-label={`Open ${project.title} case study`}
                      className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition duration-300 group-hover:bg-mint"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
