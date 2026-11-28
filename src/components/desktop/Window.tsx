"use client";

import { motion, useDragControls } from "framer-motion";
import { Copy, Minus, Square, X } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import type { WindowState } from "@/hooks/useWindowManager";
import { MOTION_DURATION, MOTION_EASE_STANDARD, MOTION_EASE_QUICK } from "@/lib/motion";

interface WindowProps {
  state: WindowState;
  isFocused: boolean;
  titleIcon?: ReactNode;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onDragEnd: (pos: { x: number; y: number }) => void;
  children: ReactNode;
}

export default function Window({
  state,
  isFocused,
  titleIcon,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onDragEnd,
  children,
}: WindowProps) {
  const dragControls = useDragControls();
  const [isCompactScreen, setIsCompactScreen] = useState(false);
  const titleId = useId();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isVisible = state.isOpen && !state.isMinimized;

  // Move keyboard focus into the window when it opens, so screen readers announce it.
  useEffect(() => {
    if (isVisible) titleRef.current?.focus({ preventScroll: true });
  }, [isVisible]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const syncMode = () => setIsCompactScreen(media.matches);
    syncMode();
    media.addEventListener("change", syncMode);
    return () => media.removeEventListener("change", syncMode);
  }, []);

  const isCompactWindow = isCompactScreen && !state.isMaximized;
  const windowShadow = isFocused
    ? "0 20px 46px rgba(34, 18, 10, 0.32), 0 40px 78px rgba(34, 18, 10, 0.24)"
    : "0 16px 34px rgba(34, 18, 10, 0.24), 0 24px 54px rgba(34, 18, 10, 0.18)";

  if (!state.isOpen || state.isMinimized) return null;

  return (
    <motion.div
      role="dialog"
      aria-labelledby={titleId}
      className="window-shadow absolute flex flex-col border"
      style={{
        width: isCompactWindow ? "calc(100% - 16px)" : state.isMaximized ? "100%" : `${state.size.width}px`,
        height: isCompactWindow ? "calc(100% - 16px)" : state.isMaximized ? "100%" : `${state.size.height}px`,
        left: isCompactWindow ? 8 : state.isMaximized ? 0 : undefined,
        top: isCompactWindow ? 8 : state.isMaximized ? 0 : undefined,
        zIndex: state.zIndex,
        borderRadius: state.isMaximized ? 0 : isCompactWindow ? 10 : 12,
        overflow: "hidden",
      }}
      initial={
        isCompactWindow
          ? { x: 0, y: 18, opacity: 0, scale: 0.98 }
          : { x: state.position.x, y: state.position.y, opacity: 0, scale: 0.96 }
      }
      animate={{
        x: state.isMaximized || isCompactWindow ? 0 : state.position.x,
        y: state.isMaximized || isCompactWindow ? 0 : state.position.y,
        opacity: 1,
        scale: isFocused ? 1 : 0.996,
        boxShadow: state.isMaximized ? "none" : windowShadow,
        borderColor: isFocused ? "rgba(215, 189, 168, 0.9)" : "rgba(215, 189, 168, 0.62)",
      }}
      exit={{ opacity: 0, scale: 0.94, y: -6, transition: { duration: 0.14, ease: MOTION_EASE_QUICK } }}
      transition={{
        duration: state.isMaximized ? MOTION_DURATION.quick : MOTION_DURATION.base,
        ease: MOTION_EASE_STANDARD,
      }}
      drag={!state.isMaximized && !isCompactWindow}
      dragControls={dragControls}
      dragMomentum={false}
      dragListener={false}
      onDragEnd={(_, info) => {
        onDragEnd({ x: state.position.x + info.offset.x, y: state.position.y + info.offset.y });
      }}
      onPointerDown={onFocus}
    >
      <div
        className="flex flex-shrink-0 select-none items-center justify-between border-b px-4"
        style={{
          height: state.isMaximized ? 44 : 40,
          borderColor: "var(--ys-border)",
          background: state.isMaximized ? "var(--ys-surface-strong)" : "var(--ys-surface)",
          cursor: state.isMaximized || isCompactWindow ? "default" : "grab",
        }}
        onPointerDown={(e) => {
          if (!state.isMaximized && !isCompactWindow) dragControls.start(e);
        }}
        onDoubleClick={onMaximize}
      >
        <div className="flex items-center gap-2.5">
          {titleIcon && <span style={{ color: "var(--ys-text-soft)" }}>{titleIcon}</span>}
          <h2
            id={titleId}
            ref={titleRef}
            tabIndex={-1}
            className="m-0 text-[14px] font-semibold"
            style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}
          >
            {state.title}
          </h2>
        </div>

        <div className="-mr-4 flex h-full items-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="focus-ring flex h-full items-center justify-center px-3.5 transition-colors hover:bg-[rgba(215,189,168,0.45)] focus-visible:bg-[rgba(215,189,168,0.45)]"
            style={{ color: "var(--ys-text-soft)" }}
            title="Minimize"
            aria-label={`Minimize ${state.title}`}
          >
            <Minus size={14} strokeWidth={1.5} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onMaximize();
            }}
            className="focus-ring flex h-full items-center justify-center px-3.5 transition-colors hover:bg-[rgba(215,189,168,0.45)] focus-visible:bg-[rgba(215,189,168,0.45)]"
            style={{ color: "var(--ys-text-soft)" }}
            title={state.isMaximized ? "Restore" : "Maximize"}
            aria-label={`${state.isMaximized ? "Restore" : "Maximize"} ${state.title}`}
          >
            {state.isMaximized ? <Copy size={12} strokeWidth={1.5} /> : <Square size={12} strokeWidth={1.5} />}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="focus-ring flex h-full items-center justify-center rounded-tr-xl px-3.5 transition-colors hover:bg-[var(--ys-accent-strong)] hover:text-[var(--ys-surface)] focus-visible:bg-[var(--ys-accent-strong)] focus-visible:text-[var(--ys-surface)]"
            style={{ color: "var(--ys-text-soft)" }}
            title="Close"
            aria-label={`Close ${state.title}`}
          >
            <X size={14} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-hidden overflow-y-auto" style={{ background: "var(--ys-surface)" }}>
        {children}
      </div>
    </motion.div>
  );
}
