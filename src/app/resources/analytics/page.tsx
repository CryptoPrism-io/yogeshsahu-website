import type { Metadata } from "next";
import AnalyticsOffer from "@/components/resources/AnalyticsOffer";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/analytics" },
  title: "AI Product Analyst",
  description:
    "An AI product analyst for founders. Add one tracking snippet, ask questions, get a weekly memo with one experiment to run next.",
  openGraph: {
    images: ["/og.png"],
    title: "AI Product Analyst | Yogesh Sahu",
    description:
      "Your analytics tell you what happened. This tells you what to do next. A live experiment, looking for 3 design partners.",
    url: "https://yogeshsahu.xyz/resources/analytics",
  },
};

export default function AnalyticsPage() {
  return (
    <div className="pb-12">
      <AnalyticsOffer />
    </div>
  );
}
