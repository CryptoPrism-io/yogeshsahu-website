"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Dock from "@/components/desktop/Dock";
import Window from "@/components/desktop/Window";
import { useWindowManager } from "@/hooks/useWindowManager";
import { WINDOW_CONFIGS, ICON_MAP, WINDOW_CONTENT } from "@/data/window-configs";
import LaunchDeck from "@/components/landing/LaunchDeck";
import MobileHome from "@/components/landing/MobileHome";
import TopNav from "@/components/layout/TopNav";

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const {
    openWindows,
    dockWindows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updatePosition,
  } = useWindowManager(WINDOW_CONFIGS);
  // Deep link: /#hire opens the Work-with-me window (resume and profiles link here).
  useEffect(() => {
    if (isMobile) return;
    if (window.location.hash === "#hire") openWindow("contact");
  }, [isMobile, openWindow]);

  const topZIndex = openWindows.reduce((max, current) => Math.max(max, current.zIndex), 0);

  if (isMobile) {
    return <MobileHome />;
  }

  return (
    <div className="desktop-surface desktop-pattern relative h-screen w-screen overflow-x-clip">
      {/* Grain overlay */}
      <svg className="pointer-events-none fixed inset-0 h-full w-full opacity-[0.04]" aria-hidden
        style={{ zIndex: 1 }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      <TopNav onOpenWindow={openWindow} activeWindow={topZIndex > 0 ? openWindows.find(w => w.zIndex === topZIndex)?.id : null} />
      
      <main id="main-content" className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden">
        <LaunchDeck onOpen={openWindow} />

        <AnimatePresence>
          {openWindows.map((w) => (
            <Window
              key={w.id}
              state={{ ...w, icon: "" }}
              isFocused={w.zIndex === topZIndex}
              titleIcon={ICON_MAP[w.id]}
              onClose={() => closeWindow(w.id)}
              onMinimize={() => minimizeWindow(w.id)}
              onMaximize={() => maximizeWindow(w.id)}
              onFocus={() => focusWindow(w.id)}
              onDragEnd={(pos) => updatePosition(w.id, pos)}
            >
              {WINDOW_CONTENT[w.id](openWindow)}
            </Window>
          ))}
        </AnimatePresence>
      </main>

      <Dock windows={dockWindows} iconMap={ICON_MAP} onOpen={openWindow} onFocus={focusWindow} />
    </div>
  );
}
