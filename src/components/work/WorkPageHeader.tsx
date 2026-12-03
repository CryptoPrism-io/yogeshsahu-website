import Link from "next/link";
import HireLink from "./HireLink";
import { CLUSTER_ORDER } from "@/data/clusters";
import { clusteredProjects, plural } from "@/lib/projects";

export default function WorkPageHeader() {
  return (
    <header className="mx-auto max-w-[1180px] px-5 pt-14 pb-10 md:px-10">
      <h1
        className="mb-[26px] font-semibold"
        style={{ fontSize: "clamp(52px,8vw,108px)", lineHeight: 1, letterSpacing: "-0.04em" }}
      >
        Work
      </h1>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="max-w-[640px]" style={{ color: "var(--muted)", fontSize: "clamp(18px,2vw,22px)", lineHeight: 1.5 }}>
          {plural(clusteredProjects.length, "case study", "case studies")} in {CLUSTER_ORDER.length} groups, from LLM training delivery,
          applied AI products and fintech data. Each one starts with the decision I made and what came of it.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/work/tasks" className="draw draw--rest">
            10 delivered tasks
          </Link>
          <HireLink />
        </div>
      </div>
    </header>
  );
}
