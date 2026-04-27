"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type MagneticButtonProps = Omit<HTMLMotionProps<"a">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function MagneticButton({
  children,
  variant = "primary",
  className = "",
  ...props
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18 });
  const springY = useSpring(y, { stiffness: 180, damping: 18 });

  return (
    <motion.a
      {...props}
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`group relative inline-flex min-h-14 items-center justify-center overflow-hidden rounded-full px-7 text-sm font-semibold transition ${
        variant === "primary"
          ? "bg-white text-ink shadow-glow hover:bg-mint"
          : "border border-white/[0.14] bg-white/[0.06] text-white backdrop-blur-xl hover:border-white/[0.28] hover:bg-white/[0.11]"
      } ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.35] to-transparent opacity-0 transition group-hover:animate-shimmer group-hover:opacity-100" />
      <span className="relative flex items-center gap-3">{children}</span>
    </motion.a>
  );
}
