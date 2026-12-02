import type { Metadata } from "next";
import LogList from "@/components/log/LogList";
import LegacyMotion from "@/components/site/LegacyMotion";
import PageShell from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Log",
  description:
    "Architecture notes, cost lessons, decision logs and weekly reflections from building products and delivering LLM-training work.",
  alternates: { canonical: "/log", types: { "application/rss+xml": "/log/rss.xml" } },
  openGraph: {
    title: "Log | Yogesh Sahu",
    description: "Architecture notes, cost lessons, decision logs and weekly reflections.",
    url: "https://yogeshsahu.xyz/log",
    images: ["/og.png"],
  },
};

export default function LogPage() {
  return (
    <PageShell id="log">
      <LegacyMotion>
        <LogList />
      </LegacyMotion>
    </PageShell>
  );
}
