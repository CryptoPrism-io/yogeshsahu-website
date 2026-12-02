import ResourcesHubCards, { type HubRow } from "./ResourcesHubCards";
import investorsData from "@/data/investors.json";
import { community } from "@/data/community";
import { founderPlaybooks } from "@/data/founder-playbooks";
import { toolkit } from "@/data/toolkit";

// Counts are read here, on the server, so the 8,600-row directory never ships with this page.
const ROWS: HubRow[] = [
  {
    href: "/resources/analytics",
    title: "AI Product Analyst",
    description: "Your analytics tell you what happened. This tells you what to do next.",
    note: "Live experiment",
  },
  {
    href: "/resources/investors",
    title: "Investors",
    description: "Angels, VCs and funds relevant to what you're building. Search, filter and export.",
    note: `${investorsData.length.toLocaleString("en-US")}+ investors`,
  },
  {
    href: "/resources/playbooks",
    title: "Playbooks",
    description: "Practical guides for building and fundraising.",
    note: `${founderPlaybooks.length} playbooks`,
  },
  {
    href: "/resources/toolkit",
    title: "Engineering Toolkit",
    description: "Skills, prompts and tools from real engineering work.",
    note: `${toolkit.length} tools`,
  },
  {
    href: "/resources/community",
    title: "Community",
    description: "Communities, programs and places worth knowing for founders.",
    note: `${community.length} places`,
  },
  {
    href: "/resources/decks",
    title: "Decks & Templates",
    description: "Pitch templates and examples.",
    note: "In preparation",
  },
];

/** /resources hub: page head, then the resource index. */
export default function ResourcesHub() {
  return (
    <div className="pb-12">
      <header className="mb-12 grid gap-5">
        <h1 className="m-0 font-semibold" style={{ fontSize: "clamp(40px, 6.5vw, 84px)", lineHeight: 1, letterSpacing: "-0.03em", maxWidth: "16ch" }}>
          Tools I&apos;ve built and collected while building companies.
        </h1>
        <p className="lede">
          Free resources for founders and builders. Analytics, investors, playbooks and engineering tools. Explore, copy, download and use.
        </p>
      </header>
      <ResourcesHubCards rows={ROWS} />
    </div>
  );
}
