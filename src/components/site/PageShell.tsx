import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import TitleStrip from "./TitleStrip";

/** Chrome for every inner page: title strip, the page's <main>, the short footer. `rubric` counts a case page's checks. */
export default function PageShell({ children, rubric }: { children: ReactNode; rubric?: number }) {
  return (
    <>
      <TitleStrip rubric={rubric} />
      <main id="main-content" tabIndex={-1} className="page">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
