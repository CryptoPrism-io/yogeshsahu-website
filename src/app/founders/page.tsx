"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import MobileNav from "@/components/layout/MobileNav";

export default function FoundersRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/resources");
  }, [router]);

  return (
    <main id="main-content" tabIndex={-1} className="h-dvh overflow-y-auto relative" style={{ background: "var(--ys-surface)", color: "var(--ys-text)" }}>
      {/* Meta refresh for crawlers / non-JS users */}
      <meta httpEquiv="refresh" content="0; url=/resources" />

      <div className="fixed top-4 left-4 z-50 hidden max-[767px]:block">
        <MobileNav />
      </div>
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
          className="text-[13px] font-bold"
          style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}
        >
          YS.
        </Link>
        <span aria-hidden style={{ width: 1, height: 14, background: "var(--ys-border)" }} />
        <span
          className="text-[13px]"
          style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
        >
          Redirecting...
        </span>
      </nav>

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
            lineHeight: 0.95,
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
    </main>
  );
}
