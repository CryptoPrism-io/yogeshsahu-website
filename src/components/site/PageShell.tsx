import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import TitleStrip from "./TitleStrip";

/** Chrome for every inner page: title strip, the page's <main>, the short footer. */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <TitleStrip />
      <main id="main-content" tabIndex={-1} className="page">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
