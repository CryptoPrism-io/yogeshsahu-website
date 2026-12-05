"use client";

import type { ReactNode } from "react";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "@/lib/analytics";

const ASKS = {
  email: {
    href: `mailto:${PROFILE.links.email}?subject=${encodeURIComponent("Role for Yogesh")}`,
    event: "email_click",
    download: undefined,
  },
  resume: { href: PROFILE.links.resume, event: "resume_download", download: "Yogesh-Sahu-resume.pdf" },
} as const;

/** The two asks every page makes: email Yogesh, download the resume. Each click is a Plausible event with `from` naming the spot. */
export default function AskLink({
  ask,
  from,
  className,
  children,
}: {
  ask: keyof typeof ASKS;
  from: string;
  className?: string;
  children: ReactNode;
}) {
  const { href, event, download } = ASKS[ask];
  return (
    <a className={className} href={href} download={download} onClick={() => trackEvent(event, { from })}>
      {children}
    </a>
  );
}
