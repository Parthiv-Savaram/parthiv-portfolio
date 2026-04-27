"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/data/portfolio";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 20));

  return (
    <header className="fixed inset-x-0 top-0 z-[90] px-4 pt-4 sm:px-6">
      <motion.nav
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-4 transition duration-300 sm:px-5 ${
          scrolled ? "glass" : "border border-white/[0.10] bg-white/[0.035] backdrop-blur-xl"
        }`}
        initial={{ opacity: 0, y: -26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="#home" className="flex items-center gap-3" aria-label="Parthiv Savaram home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-sm font-semibold text-ink">
            PS
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">Parthiv Savaram</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-white/[0.64] transition hover:bg-white/[0.10] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="group hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-mint lg:inline-flex"
        >
          Start a project
          <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] bg-white/[0.08] text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mx-auto mt-3 max-w-7xl rounded-[28px] glass p-3 lg:hidden"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm text-white/[0.72] transition hover:bg-white/[0.08] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
