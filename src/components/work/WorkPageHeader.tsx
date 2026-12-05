import Link from "next/link";
import AskLink from "@/components/site/AskLink";
import { CLUSTER_ORDER } from "@/data/clusters";
import { clusteredProjects, plural } from "@/lib/projects";

export default function WorkPageHeader() {
  return (
    <header className="page-head frame pb-10">
      <h1 className="page-title">Work</h1>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="page-lede">
          {plural(clusteredProjects.length, "case study", "case studies")} in {CLUSTER_ORDER.length} groups, from LLM training delivery,
          applied AI products and fintech data. Each one starts with the decision I made and what came of it.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/work/tasks" className="draw draw--rest">
            10 delivered tasks
          </Link>
          <AskLink ask="email" from="work_head" className="btn">
            Email me
            <span className="btn__arrow" aria-hidden="true">&rarr;</span>
          </AskLink>
        </div>
      </div>
    </header>
  );
}
