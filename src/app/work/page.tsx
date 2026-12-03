import type { Metadata } from "next";
import { CLUSTERS, CLUSTER_ORDER } from "@/data/clusters";
import { getProjectsByCluster, projectHref, projects } from "@/lib/projects";
import { caseChecks } from "@/lib/case-checks";
import { projectDetails } from "@/data/project-details";
import ClusterSection from "@/components/work/ClusterSection";
import WorkPageHeader from "@/components/work/WorkPageHeader";
import PageShell from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/work" },
  description:
    "Case studies in LLM training delivery and evaluation, fintech engineering, enterprise operations, and consumer & AI products.",
  openGraph: {
    title: "Work | Yogesh Sahu",
    description:
      "Case studies in LLM training delivery and evaluation, fintech engineering, enterprise operations, and consumer & AI products.",
    url: "https://yogeshsahu.xyz/work",
      images: ["/og.png"],
  },
};

/** How many checks each case page grades, so its card can show how far it has been read. */
const checkCounts = Object.fromEntries(
  projects
    .filter((p) => projectHref(p) === `/projects/${p.id}`)
    .map((p) => [p.id, caseChecks(projectDetails[p.id]?.caseStudy).length]),
);

export default function WorkPage() {
  return (
    <PageShell>

      <WorkPageHeader />

      <div className="mx-auto max-w-[1180px] px-5 pb-[100px] md:px-10">
        {CLUSTER_ORDER.map((id, i) => (
          <ClusterSection
            key={id}
            n={i + 1}
            of={CLUSTER_ORDER.length}
            cluster={CLUSTERS[id]}
            projects={getProjectsByCluster(id)}
            checks={checkCounts}
          />
        ))}
      </div>

    </PageShell>
  );
}
