"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 1550);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[120] grid place-items-center overflow-hidden bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(103,232,249,0.16),transparent_30rem)]" />
          <div className="noise absolute inset-0 opacity-[0.035]" />
          <motion.div
            className="relative grid h-28 w-28 place-items-center rounded-[34px] glass"
            initial={{ scale: 0.82, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-3 rounded-[26px] border border-cyan/[0.25]" />
            <motion.div
              className="absolute inset-0 rounded-[34px] border border-cyan/[0.30]"
              animate={{ rotate: 360 }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
            />
            <span className="text-xl font-semibold tracking-[0.24em] text-white">PS</span>
          </motion.div>
          <div className="absolute bottom-20 h-px w-72 overflow-hidden rounded-full bg-white/[0.10]">
            <motion.div
              className="h-full w-1/2 bg-gradient-to-r from-transparent via-cyan to-transparent"
              animate={{ x: ["-120%", "240%"] }}
              transition={{ duration: 1.25, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
