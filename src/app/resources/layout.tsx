import PageShell from "@/components/site/PageShell";

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <div className="frame pb-16">{children}</div>
    </PageShell>
  );
}
