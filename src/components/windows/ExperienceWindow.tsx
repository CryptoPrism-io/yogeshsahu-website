"use client";

import { BRAND_SVG_MAP, BrandSvg } from "@/lib/brand-svgs";
import { EXPERIENCE } from "@/data/experience";


export default function ExperienceWindow() {
  return (
    <div className="p-6">
      <p
        className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em]"
        style={{ fontFamily: "var(--font-mono)", color: "var(--ys-text-soft)" }}
      >
        Experience Timeline
      </p>

      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px" style={{ background: "var(--ys-border)" }} />

        <div className="flex flex-col gap-5">
          {EXPERIENCE.map((item) => (
            <article key={`${item.company}-${item.period}`} className="flex gap-4">
              <div className="mt-1.5 shrink-0">
                <div
                  className={`h-[15px] w-[15px] rounded-full border-2 ${item.active ? "" : ""}`}
                  style={{
                    borderColor: item.active ? "var(--ys-accent)" : "var(--ys-border)",
                    background: item.active ? "rgba(207, 79, 39, 0.2)" : "var(--ys-surface-strong)",
                  }}
                />
              </div>

              <div className="flex-1 rounded-lg border p-4" style={{ borderColor: "var(--ys-border)", background: "var(--ys-surface-strong)" }}>
                <div className="mb-1 flex items-center justify-between">
                  <p
                    className="text-[10px] uppercase tracking-[0.1em]"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--ys-text-soft)" }}
                  >
                    {item.period}
                  </p>
                  {item.active && (
                    <span
                      className="rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "rgba(11, 141, 128, 0.15)",
                        color: "var(--ys-highlight)",
                      }}
                    >
                      Current
                    </span>
                  )}
                </div>

                <p className="text-[15px] font-bold" style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}>
                  {item.role}
                </p>
                <p className="mb-2 flex items-center gap-2 text-[13px]" style={{ fontFamily: "var(--font-headline)", color: "var(--ys-accent)" }}>
                  {item.brandSlug ? (
                    <img
                      src={`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${item.brandSlug}/default.svg`}
                      alt={item.company}
                      className="h-4 w-4 object-contain"
                    />
                  ) : null}
                  {item.company}
                </p>
                <p className="mb-3 text-[14px] leading-[1.75]" style={{ fontFamily: "var(--font-body)", color: "var(--ys-text-soft)" }}>
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => {
                    const svgSlug = BRAND_SVG_MAP[tag];
                    return (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[9px]"
                        style={{
                          fontFamily: "var(--font-mono)",
                          borderColor: "var(--ys-border)",
                          color: "var(--ys-text-soft)",
                        }}
                      >
                        {svgSlug && <BrandSvg slug={svgSlug} alt={tag} />}
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
