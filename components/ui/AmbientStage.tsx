"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export function AmbientStage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 60, damping: 26 });
  const smoothY = useSpring(y, { stiffness: 60, damping: 26 });
  const translateX = useTransform(smoothX, [-0.5, 0.5], ["-3%", "3%"]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], ["-2%", "2%"]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      x.set(event.clientX / window.innerWidth - 0.5);
      y.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", onPointerMove);
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [x, y]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <motion.div
        className="absolute inset-[-12%] bg-[radial-gradient(circle_at_20%_18%,rgba(103,232,249,0.16),transparent_28rem),radial-gradient(circle_at_76%_16%,rgba(167,139,250,0.12),transparent_28rem),radial-gradient(circle_at_50%_82%,rgba(182,243,109,0.08),transparent_28rem),linear-gradient(135deg,#040711_0%,#08101f_48%,#040711_100%)]"
        style={{ x: translateX, y: translateY }}
      />
      <div className="grid-field absolute inset-0 opacity-55" />
      <div className="noise absolute inset-0 opacity-[0.04] mix-blend-soft-light" />
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-cyan/[0.10] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-ink via-ink/[0.75] to-transparent" />
    </div>
  );
}
