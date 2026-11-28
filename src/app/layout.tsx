import { PROFILE } from "@/data/profile";
import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Sora, Work_Sans } from "next/font/google";
import { LazyMotion, domAnimation } from "framer-motion";
import Script from "next/script";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["400", "700", "800"],
  variable: "--font-serif-display",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-headline",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: PROFILE.pageTitle,
  description: PROFILE.metaDescription,
  metadataBase: new URL("https://yogeshsahu.xyz"),
  openGraph: {
    title: PROFILE.pageTitle,
    description: PROFILE.metaDescription,
    url: "https://yogeshsahu.xyz",
    siteName: "yogeshsahu.xyz",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: PROFILE.pageTitle,
    description: PROFILE.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://yogeshsahu.xyz",
  },
  other: {
    'llms-txt': 'https://yogeshsahu.xyz/llms.txt',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Yogesh Sahu",
    jobTitle: "Forward Deployed Engineer & LLM Training and Evaluation Lead",
    url: "https://yogeshsahu.xyz",
    sameAs: [
      PROFILE.links.linkedin,
      "https://github.com/CryptoPrism-io",
    ],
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

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${sora.variable} ${workSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
        <LazyMotion features={domAnimation}>
          {children}
        </LazyMotion>
      </body>
    </html>
  );
}
