// Cuts one readable detail out of each project screenshot for its tile cover.
// Run: node scripts/make-thumbs.mjs   (writes public/images/thumbs/<id>.webp, 960x640)
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const OUT_W = 960;
const OUT_H = 640;

/** id: [source under public/images/projects, left, top, width, height] in source pixels, always 3:2. */
const CROPS = {
  'cryptoprism-onchain': ['cryptoprism-onchain/02-onchain.webp', 480, 462, 480, 320],
  'cryptoprism-api': ['cryptoprism-api/01-dashboard.webp', 440, 572, 400, 267],
  'timesfm-trading-bot': ['timesfm-trading-bot/01-tier1-wide-swing.webp', 425, 930, 660, 440],
  pratyaksha: ['pratyaksha/02-soul-mapping.webp', 990, 128, 540, 360],
  gyanmarg: ['gyanmarg/04-visualizations.webp', 715, 245, 670, 447],
  'ai-bharatverse': ['ai-bharatverse/01-landing.webp', 395, 96, 510, 340],
  kari: ['kari/01-collect-relics.webp', 61, 0, 658, 439],
  'trinetry-erp': ['trinetry-erp/01-mission-control.webp', 0, 0, 480, 320],
  fxsaarthi: ['fxsaarthi/01-saarthi.webp', 775, 425, 465, 310],
  'pgg-erp': ['pgg-erp/01-sales-dashboard.webp', 140, 100, 480, 320],
  'pgg-crm': ['pgg-crm/01-pipeline-kanban.webp', 130, 40, 480, 320],
};

for (const [id, [src, left, top, width, height]] of Object.entries(CROPS)) {
  await sharp(`${root}public/images/projects/${src}`)
    .extract({ left, top, width, height })
    .resize(OUT_W, OUT_H, { kernel: 'lanczos3' })
    .webp({ quality: 80 })
    .toFile(`${root}public/images/thumbs/${id}.webp`);
  console.log(id);
}
