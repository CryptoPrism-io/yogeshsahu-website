"use client";

import type { LeadershipLens as LensData } from "@/data/case-studies/types";
import Reveal from "@/components/ui/Reveal";

const SLOTS: { key: keyof LensData; eyebrow: string; label: string }[] = [
  { key: 'call', eyebrow: '01', label: 'The call' },
  { key: 'bet', eyebrow: '02', label: 'The bet' },
  { key: 'tradeoff', eyebrow: '03', label: 'The trade-off' },
  { key: 'outcome', eyebrow: '04', label: 'The outcome' },
  { key: 'coordinated', eyebrow: '05', label: 'Coordinated' },
  { key: 'nextStep', eyebrow: '06', label: 'Where this goes next' },
];

export default function LeadershipLens({ lens }: { lens: LensData }) {
  return (
    <Reveal>
      <section
        aria-label="Leadership lens"
        className="mb-12 w-full pt-6"
        style={{ borderTop: "1px solid var(--ink)" }}
    >
      <p
        className="h3"
        style={{ marginBottom: 24 }}
      >
        Leadership lens
      </p>
      <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
        {SLOTS.map((slot) => (
          <div key={slot.key}>
            <p
              className="mb-1 text-[13px] font-bold"
              style={{
                fontFamily: "var(--font-sans)",
                color: "var(--ys-text-soft)",
              }}
            >
              {slot.label}
            </p>
            <p
              className="max-w-[52ch] text-[17px] leading-[1.55]"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--ys-text)",
              }}
            >
              {lens[slot.key]}
            </p>
          </div>
        ))}
      </div>
    </section>
    </Reveal>
  );
}
