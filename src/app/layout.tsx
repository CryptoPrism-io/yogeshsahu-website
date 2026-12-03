import { PROFILE } from "@/data/profile";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { CheckBox } from "@/components/grader/Check";
import Motion from "@/components/site/Motion";
import SiteNav from "@/components/site/SiteNav";
import { jetbrainsMono, switzer } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: PROFILE.pageTitle, template: "%s | Yogesh Sahu" },
  description: PROFILE.metaDescription,
  metadataBase: new URL("https://yogeshsahu.xyz"),
  openGraph: {
    title: PROFILE.pageTitle,
    description: PROFILE.metaDescription,
    url: "https://yogeshsahu.xyz",
    siteName: "yogeshsahu.xyz",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Yogesh Sahu: Forward Deployed Engineer and LLM Training & Evaluation Lead" }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
  icons: { apple: "/apple-touch-icon.png" },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "llms-txt": "https://yogeshsahu.xyz/llms.txt",
  },
};

export const viewport: Viewport = {
  themeColor: "#c75f3a",
};

// Runs before first paint. Hidden-until-revealed styles only apply when JS and motion are on,
// and are dropped again if the engine has not booted after 4 s.
const flags = `(function(){var c=document.documentElement.classList;c.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){c.add('motion');setTimeout(function(){if(!c.contains('is-booted'))c.remove('motion')},4000)}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yogesh Sahu",
  jobTitle: "Forward Deployed Engineer & LLM Training and Evaluation Lead",
  url: "https://yogeshsahu.xyz",
  sameAs: [PROFILE.links.linkedin, PROFILE.links.github],
  worksFor: {
    "@type": "Organization",
    name: "Trinetry Infotech Pvt Ltd",
  },
  knowsAbout: [
    "LLM Training & Evaluation",
    "RL Environments",
    "Coding-Agent Evaluation",
    "Forward Deployed Engineering",
    "AI Integration",
    "FinTech Architecture",
    "Data Pipelines",
    "Solution Architecture",
    "Product Engineering",
    "Cognitive AI",
    "EdTech",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Strathclyde",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${switzer.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div id="curtain" aria-hidden="true" hidden>
          <div className="curtain__panel" />
          <p className="curtain__status mono">
            <span className="curtain__path" data-curtain-path>
              /
            </span>
            <span className="check" data-state="pending" data-curtain-check>
              <CheckBox />
              <span data-curtain-word>pending</span>
            </span>
          </p>
        </div>
        <SiteNav />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {/* Plausible (self-hosted, cookieless) analytics */}
        {process.env.NEXT_PUBLIC_PLAUSIBLE_SITE && process.env.NEXT_PUBLIC_PLAUSIBLE_HOST && (
          <Script
            id="plausible"
            strategy="afterInteractive"
            src={`${process.env.NEXT_PUBLIC_PLAUSIBLE_HOST}/js/script.outbound-links.js`}
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_SITE}
            data-outbound-links
            data-file-downloads
          />
        )}
        <Motion />
      </body>
    </html>
  );
}
