"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageSquare, Send, UserRound } from "lucide-react";
import { contactEmail } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="glass overflow-hidden rounded-[38px]">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative p-7 sm:p-10 lg:p-12">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(103,232,249,0.13),transparent_24rem)]" />
              <div className="relative">
                <SectionHeading
                  eyebrow="Contact"
                  title="Let's build something exceptional."
                  text="Share the project you have in mind. I can help turn it into a polished portfolio, business website, landing page, dashboard, or interactive 3D experience."
                />

                <Reveal delay={0.12} className="mt-9">
                  <a
                    href={`mailto:${contactEmail}`}
                    className="group inline-flex max-w-full items-center gap-4 rounded-[24px] border border-white/[0.12] bg-ink/[0.45] p-4 text-left backdrop-blur-xl transition hover:border-cyan/[0.45] hover:bg-white/[0.06]"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cyan/[0.12] text-cyan">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-[0.22em] text-white/[0.38]">
                        Email
                      </span>
                      <span className="mt-1 block break-all text-sm font-semibold text-white sm:text-base">
                        {contactEmail}
                      </span>
                    </span>
                    <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-white/[0.36] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:block" />
                  </a>
                </Reveal>
              </div>
            </div>

            <Reveal className="border-t border-white/[0.08] bg-ink/[0.38] p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <form
                action={`mailto:${contactEmail}`}
                method="post"
                encType="text/plain"
                className="grid gap-5"
              >
                <label className="group grid gap-2">
                  <span className="text-sm font-medium text-white/[0.70]">Name</span>
                  <span className="flex items-center gap-3 rounded-2xl border border-white/[0.10] bg-white/[0.055] px-4 py-3.5 transition group-focus-within:border-cyan/[0.55] group-focus-within:bg-white/[0.075]">
                    <UserRound className="h-5 w-5 text-white/[0.34]" />
                    <input
                      name="name"
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/[0.28]"
                    />
                  </span>
                </label>

                <label className="group grid gap-2">
                  <span className="text-sm font-medium text-white/[0.70]">Email</span>
                  <span className="flex items-center gap-3 rounded-2xl border border-white/[0.10] bg-white/[0.055] px-4 py-3.5 transition group-focus-within:border-cyan/[0.55] group-focus-within:bg-white/[0.075]">
                    <Mail className="h-5 w-5 text-white/[0.34]" />
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/[0.28]"
                    />
                  </span>
                </label>

                <label className="group grid gap-2">
                  <span className="text-sm font-medium text-white/[0.70]">Project</span>
                  <span className="flex items-start gap-3 rounded-2xl border border-white/[0.10] bg-white/[0.055] px-4 py-3.5 transition group-focus-within:border-cyan/[0.55] group-focus-within:bg-white/[0.075]">
                    <MessageSquare className="mt-1 h-5 w-5 text-white/[0.34]" />
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell me what you want to build"
                      className="w-full resize-none bg-transparent text-sm leading-7 text-white outline-none placeholder:text-white/[0.28]"
                    />
                  </span>
                </label>

                <motion.button
                  type="submit"
                  className="group mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-7 text-sm font-semibold text-ink shadow-glow transition duration-300 hover:bg-mint"
                  whileTap={{ scale: 0.98 }}
                >
                  Send inquiry
                  <Send className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </motion.button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
