"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PageShell from "@/components/site/PageShell";

export default function FoundersRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/resources");
  }, [router]);

  return (
    <PageShell id="founders">
      {/* Meta refresh for crawlers / non-JS users */}
      <meta httpEquiv="refresh" content="0; url=/resources" />

      <div className="mx-auto max-w-[600px] px-5 pt-32 pb-16 text-center">
        <p
          className="mb-3 text-[13px] font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--ys-accent-strong)" }}
        >
          Page moved
        </p>
        <h1
          className="mb-4 font-bold"
          style={{
            fontFamily: "var(--font-headline)",
            color: "var(--ys-text)",
            fontSize: "clamp(28px,5vw,48px)",
            lineHeight: 1.03,
            letterSpacing: "-0.025em",
          }}
        >
          Founders is now Resources
        </h1>
        <p
          className="mb-8 text-[15px] leading-[1.7]"
          style={{ fontFamily: "var(--font-body)", color: "var(--ys-text-soft)" }}
        >
          We renamed and expanded the hub. Founder content and builder content
          now live together under Resources.
        </p>
        <Link
          href="/resources"
          className="inline-block px-6 py-3 text-[13px] transition-opacity hover:opacity-80"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            background: "var(--ys-highlight)",
            color: "var(--ys-surface)",
          }}
        >
          Go to Resources
        </Link>
      </div>
    </PageShell>
  );
}
