import type { CSSProperties } from "react";

/** Columns of a card grid at each width: phones, 640 px and up, 1024 px and up. Matches `.fit` in globals.css. */
export type Cols = { sm: number; md: number; lg: number };

const SIZES = ["sm", "md", "lg"] as const;

/** The grid's column counts, as the CSS variables `.fit` reads. */
export const fitStyle = (cols: Cols) =>
  ({ "--cols-sm": cols.sm, "--cols-md": cols.md, "--cols-lg": cols.lg }) as CSSProperties;

/**
 * Props for card `i` of `count`. The last card spans the columns its row would leave empty and lays out
 * across them (cover in the first, text in the rest), so no grid ends on a blank cell.
 */
export function fitItem(cols: Cols, count: number, i: number) {
  if (i !== count - 1) return {};
  const style: Record<string, number> = {};
  const wide: string[] = [];
  for (const size of SIZES) {
    const left = count % cols[size];
    if (!left) continue;
    style[`--span-${size}`] = cols[size] - left + 1;
    wide.push(size);
  }
  return wide.length ? { "data-wide": wide.join(" "), style: style as CSSProperties } : {};
}
