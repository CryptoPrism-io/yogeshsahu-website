"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Older inner-page components still animate with framer-motion; this keeps them honouring reduced motion. */
export default function LegacyMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
