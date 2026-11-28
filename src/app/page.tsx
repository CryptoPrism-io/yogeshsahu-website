import type { Metadata } from "next";
import DesktopHome from "@/components/home/DesktopHome";
import MobileHome from "@/components/landing/MobileHome";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Both layouts are in the static HTML and CSS picks one, so phones never flash the desktop first.
export default function Home() {
  return (
    <div id="main-content" tabIndex={-1}>
      <div className="md:hidden">
        <MobileHome />
      </div>
      <div className="hidden md:block">
        <DesktopHome />
      </div>
    </div>
  );
}
