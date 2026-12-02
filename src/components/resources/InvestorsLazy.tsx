"use client";

import dynamic from "next/dynamic";
import { CheckBox } from "@/components/grader/Check";

// The directory carries 8,600 rows of data. It loads after the page has painted, never with it.
const InvestorsSection = dynamic(() => import("./InvestorsSection"), {
  ssr: false,
  loading: () => (
    <p className="check mono" data-state="running" style={{ minHeight: "60svh", alignItems: "flex-start" }}>
      <CheckBox />
      <span>loading the directory</span>
    </p>
  ),
});

export default function InvestorsLazy() {
  return <InvestorsSection />;
}
