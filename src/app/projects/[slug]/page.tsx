import { projects } from "@/lib/projects";
import { projectDetails } from "@/data/project-details";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LeadershipLens from "@/components/work/LeadershipLens";
import HireLink from "@/components/work/HireLink";
import CaseStudyBlocks from "@/components/work/CaseStudyBlocks";
import ProjectGallery from "@/components/work/ProjectGallery";
import PageEvent from "@/components/ui/PageEvent";
import TrackClick from "@/components/ui/TrackClick";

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
      title: `${project.name} — Yogesh Sahu`,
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

  if (!project) {
    return (
      <main
        className="flex min-h-dvh items-center justify-center"
        style={{ background: "var(--ys-surface)" }}
      >
        <div className="text-center">
          <h1
            className="mb-4 text-[2rem] font-black"
            style={{
              fontFamily: "var(--font-headline)",
              color: "var(--ys-text)",
            }}
          >
            Project Not Found
          </h1>
          <Link
            href="/"
            className="text-[13px] font-medium underline"
            style={{ color: "var(--ys-accent-strong)" }}
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" tabIndex={-1} className="h-dvh overflow-y-auto" style={{ background: "var(--ys-surface)" }}>
      <PageEvent event="case_study_read" props={{ project: project.id }} />
      <nav
        className="fixed top-4 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-4 px-4 py-2"
        style={{
          background: "color-mix(in oklch, var(--ys-surface) 78%, transparent)",
          backdropFilter: "blur(14px) saturate(120%)",
          WebkitBackdropFilter: "blur(14px) saturate(120%)",
          border: "1px solid color-mix(in oklch, var(--ys-border) 70%, transparent)",
          borderRadius: 9999,
          boxShadow: "0 8px 24px -12px oklch(0% 0 0 / 0.18)",
        }}
      >
        <Link
          href="/"
          aria-label="Home"
          className="-my-2 py-2 text-[14px] font-bold"
          style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}
        >
          YS.
        </Link>
        <span aria-hidden style={{ width: 1, height: 14, background: "var(--ys-border)" }} />
        <Link
          href="/work"
          className="-my-2 py-2 text-[14px]"
          style={{ fontFamily: "var(--font-body)", color: "var(--ys-text-soft)" }}
        >
          Work
        </Link>
      </nav>

      <header className="mx-auto max-w-[1100px] px-5 pt-20 pb-10">
        <p
          className="mb-3 text-[13px] font-bold"
          style={{
            fontFamily: "var(--font-sans)",
            color: "var(--ys-text-soft)",
          }}
        >
          {project.tags.join(" / ")}
        </p>
        <h1
          className="mb-5 font-bold"
          style={{
            fontFamily: "var(--font-headline)",
            color: "var(--ys-text)",
            fontSize: "clamp(40px,6.4vw,84px)",
            lineHeight: 0.92,
            letterSpacing: "-0.03em",
          }}
        >
          {project.name}
        </h1>
        <p
          className="mb-6 max-w-[60ch] text-[15px] leading-[1.8]"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--ys-text-soft)",
          }}
        >
          {project.tagline}
        </p>
        <div className="mb-14 flex flex-wrap items-stretch gap-3.5">
          <div
            className="border px-[22px] py-4"
            style={{
              borderColor: "var(--ys-hairline)",
              background: "var(--ys-surface-strong)",
              minWidth: 150,
            }}
          >
            <p
              className="text-[26px] font-bold tabular-nums leading-none"
              style={{
                fontFamily: "var(--font-headline)",
                color: "var(--ys-accent-strong)",
                fontFeatureSettings: '"tnum"',
              }}
            >
              {project.stat}
            </p>
            <p
              className="mt-[7px] text-[13px]"
              style={{
                fontFamily: "var(--font-sans)",
                color: "var(--ys-text-soft)",
              }}
            >
              {project.statLabel}
            </p>
          </div>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center border px-[26px] text-[13px] transition-colors hover:opacity-80"
              style={{
                fontFamily: "var(--font-sans)",
                borderColor: "var(--ys-btn-accent-border)",
                background: "var(--ys-btn-accent-bg)",
                color: "var(--ys-accent-strong)",
              }}
            >
              Live App
            </a>
          )}
          {project.githubHref && !project.hideGithub && (
            <a
              href={project.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center border px-[26px] text-[13px] transition-colors hover:opacity-80"
              style={{
                fontFamily: "var(--font-sans)",
                borderColor: "var(--ys-border)",
                color: "var(--ys-text)",
              }}
            >
              View Source
            </a>
          )}
          {project.reportHref && (
            <TrackClick event="deep_dive_open" props={{ project: project.id }}>
              <a
                href={project.reportHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center border px-[26px] text-[13px] transition-colors hover:opacity-80"
                style={{
                  fontFamily: "var(--font-sans)",
                  borderColor: "var(--ys-btn-teal-border)",
                  background: "var(--ys-btn-teal-bg)",
                  color: "var(--ys-highlight)",
                }}
              >
                Deep Dive
              </a>
            </TrackClick>
          )}
        </div>
      </header>

      {project.image && (
      <div className="mx-auto max-w-[1100px] px-5 pb-8">
        {project.image && (
          <Image
            src={project.image}
            alt={project.name}
            width={1600}
            height={900}
            priority
            className="w-full rounded-xl object-cover"
          />
        )}
      </div>
      )}

      {project.gallery && project.gallery.images.length > 1 && (
        <ProjectGallery gallery={project.gallery} projectName={project.name} />
      )}

      {project.reports && project.reports.length > 0 && (
        <div className="mx-auto max-w-[1100px] px-5 pb-10">
          <h2
            className="mb-4 text-[14px] font-bold"
            style={{
              fontFamily: "var(--font-headline)",
              color: "var(--ys-text)",
            }}
          >
            Deep Dives
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.reports.map((report) => (
              <a
                key={report.href}
                href={report.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border px-4 py-3 text-center transition-colors hover:opacity-80"
                style={{
                  borderColor: "var(--ys-btn-teal-border)",
                  background: "var(--ys-btn-teal-bg)",
                }}
              >
                <p
                  className="text-[13px] font-bold"
                  style={{
                    fontFamily: "var(--font-headline)",
                    color: "var(--ys-highlight)",
                  }}
                >
                  {report.label}
                </p>
              </a>
            ))}
          </div>
        </div>
      )}

      {project.caseStudy && (
        <div className="mx-auto max-w-[1100px] px-5 pt-2">
          <LeadershipLens lens={project.caseStudy.leadershipLens} />
        </div>
      )}

      {project.caseStudy && project.caseStudy.sections.length > 0 && (
        <CaseStudyBlocks sections={project.caseStudy.sections} />
      )}

      <footer className="px-10 py-[72px]" style={{ borderTop: "1px solid var(--ys-border)" }}>
        <div className="mx-auto max-w-[1100px] grid gap-8">
          <p
            className="m-0"
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(1.75rem, 5vw, 3.25rem)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              color: "var(--ys-text)",
              maxWidth: "28ch",
            }}
          >
            Build something they&apos;ll remember.
          </p>
          <div>
            <HireLink />
          </div>
          <div
            className="flex justify-between items-baseline pt-2"
            style={{ borderTop: "1px solid var(--ys-border)" }}
          >
            <span
              className="text-[13px] font-bold"
              style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}
            >
              YS.
            </span>
            <span
              className="text-[13px]"
              style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
            >
              yogeshsahu.xyz
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
