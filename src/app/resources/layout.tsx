import type { Metadata } from "next";
import LegacyMotion from "@/components/site/LegacyMotion";
import PageShell from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Free resources for founders and builders: analytics, 8,600+ investors, playbooks, engineering toolkit, deck templates and community.",
  openGraph: { images: ["/og.png"] },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageShell id="resources">

      <div className="mx-auto max-w-[1280px] px-5 pt-14 pb-16 md:px-10">
        <LegacyMotion>{children}</LegacyMotion>
      </div>

    </PageShell>
  );
}
