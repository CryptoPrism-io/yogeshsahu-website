import type { Metadata } from "next";
import { CLUSTERS, CLUSTER_ORDER } from "@/data/clusters";
import { getProjectsByCluster } from "@/lib/projects";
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

export default function WorkPage() {
  return (
    <PageShell id="work">

      <WorkPageHeader />

      <div className="mx-auto max-w-[1180px] px-5 pb-[100px] md:px-10">
        {CLUSTER_ORDER.map((id, i) => (
          <ClusterSection
            key={id}
            n={i + 1}
            of={CLUSTER_ORDER.length}
            cluster={CLUSTERS[id]}
            projects={getProjectsByCluster(id)}
          />
        ))}
      </div>

    </PageShell>
  );
}
