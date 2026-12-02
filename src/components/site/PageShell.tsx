import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import TitleStrip from "./TitleStrip";

/** Chrome for every inner page: title strip, the page's <main>, the short footer. */
export default function PageShell({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <TitleStrip id={id} />
      <main id="main-content" tabIndex={-1} className="page">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
