import PageShell from "@/components/site/PageShell";

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1280px] px-5 pt-14 pb-16 md:px-10">{children}</div>
    </PageShell>
  );
}
