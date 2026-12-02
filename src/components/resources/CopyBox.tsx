"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Mono code box with a copy button. Fires copy_skill (piece) on copy.
 */
export default function CopyBox({
  label,
  code,
  piece,
  maxHeight,
}: {
  label: string;
  code: string;
  piece: string;
  maxHeight?: number;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* clipboard unavailable, still show feedback */
    }
    trackEvent("copy_skill", { piece });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ borderTop: "1px solid var(--ink)" }}>
      <div className="flex items-center justify-between gap-3 py-2">
        <span className="text-[14px] font-semibold">{label}</span>
        <button type="button" onClick={handleCopy} className="btn btn--ghost btn--sm" aria-live="polite">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        tabIndex={0}
        className="mono m-0 overflow-x-auto p-4 leading-[1.7]"
        style={{
          background: "var(--color-paper-muted)",
          maxHeight: maxHeight ?? undefined,
          overflowY: maxHeight ? "auto" : undefined,
        }}
      >
        {code}
      </pre>
    </div>
  );
}
