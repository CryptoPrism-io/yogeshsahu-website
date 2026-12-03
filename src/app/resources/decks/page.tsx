import type { Metadata } from "next";
import ResourcePageHeader from "@/components/resources/ResourcePageHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/decks" },
  title: "Decks & Templates",
  description: "Pitch deck templates, sample decks, a data room checklist and a one-pager structure. In preparation.",
};

export default function DecksPage() {
  return (
    <div className="space-y-8 pb-12">
      <ResourcePageHeader
        eyebrow="Resources / Decks and templates"
        title="Pitch decks and templates"
        description="Slide-by-slide pitch deck templates, sample decks, a data room checklist and a one-pager structure."
      />
      <p className="slab m-0 max-w-[60ch]">In preparation. Nothing to download yet.</p>
    </div>
  );
}
