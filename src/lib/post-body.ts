// Turns a post's plain-text body into blocks. Weekly reviews are written by a bot in loose
// markdown: "Shipped" and "In progress" become headings, and what sits under them becomes a list.

export type Item = { label?: string; lines: string[] };
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: Item[] };

const HEADING = /^(Shipped|In progress):?\s*/i;
const BULLET = /^\s*[-*]\s+/;
/** "repo-name: text", "repo-a and repo-b: text" or "repo-name, text". */
const LABELLED = /^([\w.-]+(?: and [\w.-]+)?)(?::|,)\s+(.+)$/;

const plain = (s: string) => s.replace(/\*\*|__/g, "").replace(/(^|\s)[_*]([^_*\s][^_*]*)[_*](?=[\s:,.]|$)/g, "$1$2").trim();

/** One list chunk: either a run of bullets, or a label line followed by its lines. */
function toItems(lines: string[]): Item[] {
  if (lines.every((l) => BULLET.test(l))) {
    return lines.map((l) => {
      const text = l.replace(BULLET, "");
      const m = text.match(LABELLED);
      return m ? { label: m[1], lines: [m[2]] } : { lines: [text] };
    });
  }
  const [head, ...rest] = lines;
  if (rest.length) return [{ label: head.replace(/:$/, ""), lines: rest.map((l) => l.replace(BULLET, "")) }];
  const m = head.match(LABELLED);
  return m ? [{ label: m[1], lines: [m[2]] }] : [];
}

export function parseBody(body: string): Block[] {
  const blocks: Block[] = [];
  let inSection = false;
  for (const chunk of body.split(/\n\s*\n/)) {
    let lines = chunk.split("\n").map(plain).filter(Boolean);
    if (!lines.length) continue;

    const heading = lines[0].match(HEADING);
    if (heading) {
      blocks.push({ type: "h2", text: heading[1][0].toUpperCase() + heading[1].slice(1).toLowerCase() });
      inSection = true;
      const rest = lines[0].slice(heading[0].length);
      lines = rest ? [rest, ...lines.slice(1)] : lines.slice(1);
      if (!lines.length) continue;
      if (rest) {
        blocks.push({ type: "p", text: lines.join(" ") });
        continue;
      }
    } else if (/^(Next week|Reflection)/i.test(lines[0])) {
      inSection = false;
    }

    const items = inSection ? toItems(lines) : [];
    if (!items.length) {
      blocks.push({ type: "p", text: lines.join(" ") });
      continue;
    }
    const last = blocks[blocks.length - 1];
    if (last?.type === "list") last.items.push(...items);
    else blocks.push({ type: "list", items });
  }
  return blocks;
}
