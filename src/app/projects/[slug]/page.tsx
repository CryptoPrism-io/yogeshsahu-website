import { noBreak, projects } from "@/lib/projects";
import { projectDetails } from "@/data/project-details";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import LeadershipLens from "@/components/work/LeadershipLens";
import RunCard from "@/components/work/RunCard";
import Exhibit from "@/components/work/Exhibit";
import CaseStudyBlocks from "@/components/work/CaseStudyBlocks";
import RelatedProjects from "@/components/work/RelatedProjects";
import { caseChecks } from "@/lib/case-checks";
import ProjectGallery from "@/components/work/ProjectGallery";
import PageEvent from "@/components/ui/PageEvent";
import TrackClick from "@/components/ui/TrackClick";
import PageShell from "@/components/site/PageShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectDetails[slug];
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.name} | Yogesh Sahu`,
      description: project.tagline,
      url: `https://yogeshsahu.xyz/projects/${project.id}`,
      images: ["/og.png"],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectDetails[slug];

  const card = projects.find((p) => p.id === slug);

  if (!project || !card) notFound();

  const study = project.caseStudy;
  const checks = caseChecks(study);

  return (
    <PageShell rubric={checks.length}>
      <PageEvent event="case_study_read" props={{ project: project.id }} />

      <div className="case frame">
      <header className="case-head">
        <div>
          <p className="page-eyebrow case-head__tags">{project.tags.join(" / ")}</p>
          <h1 className="page-title case-head__title">{noBreak(project.name)}</h1>
          <p className="case-head__lede">{project.tagline}</p>
          {card.stat && (
            <p className="case-head__stat">
              <b>{card.stat}</b>
              {card.statLabel}
            </p>
          )}
          {(project.href || (project.githubHref && !project.hideGithub) || project.reportHref) && (
            <div className="case-head__links">
              {project.href && (
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  Live app
                </a>
              )}
              {project.githubHref && !project.hideGithub && (
                <a href={project.githubHref} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  View source
                </a>
              )}
              {project.reportHref && (
                <TrackClick event="deep_dive_open" props={{ project: project.id }}>
                  <a href={project.reportHref} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                    Deep dive
                  </a>
                </TrackClick>
              )}
            </div>
          )}
        </div>
      </header>
      <RunCard p={card} checks={checks} />
      <div className="case__body">

      {project.caseStudy?.exhibit && <Exhibit exhibit={project.caseStudy.exhibit} />}

      {project.image && (
      <div className="pb-8">
        {project.image && (
          <Image
            src={project.image}
            alt={project.name}
            width={1600}
            height={900}
            priority
            className="w-full object-cover"
          />
        )}
      </div>
      )}

      {project.gallery && project.gallery.images.length > 1 && (
        <ProjectGallery gallery={project.gallery} projectName={project.name} />
      )}

      {project.reports && project.reports.length > 0 && (
        <div className="pb-10">
          <h2
            className="mb-4 text-[14px] font-bold"
            style={{
              fontFamily: "var(--font-headline)",
              color: "var(--ys-text)",
            }}
          >
            Deep dives
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.reports.map((report) => (
              <a
                key={report.href}
                href={report.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                {report.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {project.caseStudy && (
        <div className="pt-2">
          <LeadershipLens lens={project.caseStudy.leadershipLens} />
        </div>
      )}

      {project.caseStudy && project.caseStudy.sections.length > 0 && (
        <CaseStudyBlocks sections={project.caseStudy.sections} shown={project.stat} />
      )}

      {study?.related && study.related.length > 0 && <RelatedProjects related={study.related} />}
      </div>
      </div>

    </PageShell>
  );
}
