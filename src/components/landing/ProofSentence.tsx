import { PROFILE, formatProof } from "@/data/profile";

/** "10,000+ LLM-training tasks delivered, $30M+ in client engagements and 50,000+ grading criteria audited." */
export default function ProofSentence({ figureSize = 17 }: { figureSize?: number }) {
  const n = PROFILE.proofs.length;
  return (
    <>
      {PROFILE.proofs.map((p, i) => (
        <span key={p.label}>
          <b className="t-figure" style={{ color: "var(--ys-accent-strong)", fontSize: figureSize }}>
            {formatProof(p)}
          </b>{" "}
          {/^[A-Z][a-z]/.test(p.label) ? p.label.charAt(0).toLowerCase() + p.label.slice(1) : p.label}
          {i < n - 2 ? ", " : i === n - 2 ? " and " : "."}
        </span>
      ))}
    </>
  );
}
