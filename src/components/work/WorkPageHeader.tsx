"use client";

import { motion } from "framer-motion";
import HireLink from "./HireLink";

export default function WorkPageHeader() {
  return (
    <header className="mx-auto max-w-[1180px] px-10 pt-[72px] pb-10">
      <motion.p
        className="mb-[18px] text-[13px]"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
      >
        Case studies
      </motion.p>
      <motion.h1
        className="mb-[26px] font-bold"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontFamily: "var(--font-headline)",
          color: "var(--ys-text)",
          fontSize: "clamp(52px,8vw,108px)",
          lineHeight: 0.9,
          letterSpacing: "-0.03em",
        }}
      >
        Work
      </motion.h1>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.p
          className="max-w-[640px]"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--ys-text-soft)",
            fontSize: "clamp(18px,2vw,23px)",
            lineHeight: 1.5,
          }}
        >
          Case studies from LLM training delivery, applied AI products and fintech data. Each one starts with the
          decision I made and what came of it.
        </motion.p>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.32, delay: 0.2 }}
        >
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/work/tasks"
              className="text-[13px] font-semibold underline underline-offset-4"
              style={{ fontFamily: "var(--font-sans)", color: "var(--ys-accent-strong)" }}
            >
              10 delivered tasks
            </a>
            <HireLink />
          </div>
        </motion.div>
      </div>
    </header>
  );
}

