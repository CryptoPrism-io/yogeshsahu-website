import LegacyMotion from "@/components/site/LegacyMotion";
import PageShell from "@/components/site/PageShell";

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
