import type { ClusterId } from '@/data/clusters';
import { CLUSTER_ORDER } from '@/data/clusters';

export type Category = 'fintech' | 'ai' | 'quant' | 'web' | 'tools';

export interface GalleryImage {
  src: string;
  caption: string;
}

export interface Gallery {
  layout: 'wide' | 'mobile';
  intro?: string;
  images: GalleryImage[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  stat: string;
  statLabel: string;
  tags: string[];
  category: Category[];
  language: string;
  featured: boolean;
  href: string;
  githubHref: string;
  hideGithub?: boolean;
  htmlHref?: string;
  image?: string;
  /** One readable detail cut from a screenshot for the tile cover (scripts/make-thumbs.mjs), 960x640. */
  thumb?: string;
  gallery?: Gallery;
  reportHref?: string;
  reports?: { label: string; href: string }[];
  cluster?: ClusterId;
  /** Link straight to an internal page instead of /projects/[id] (e.g. /resources/analytics). */
  internalHref?: string;
  /** What the work does, in order, in words taken from the description or the case study's exhibit. Drawn on the cover when there is no screenshot. */
  stages?: string[];
  /** How often it runs, when the stat says so. Drawn as a tick row. */
  cadence?: 'daily' | 'scheduled';
}

/** "DB-H" stays on one line: hyphens inside a word become non-breaking hyphens. */
export const noBreak = (text: string) => text.replace(/(?<=\w)-(?=\w)/g, '\u2011');

/** "1 case study", "5 case studies". */
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** A stat is a number ("28", "10,000+", "<50ms") or a word ("Daily", "Signal"). Words are never shown as figures. */
export const hasNumber = (stat: string) => /\d/.test(stat);

/** Whole-number stats small enough to draw one box per unit ("28" FX pairs). 0 for everything else. */
export function unitCount(stat: string) {
  const n = /^\d+$/.test(stat) ? Number(stat) : 0;
  return n <= 40 ? n : 0;
}

export const projects: Project[] = [
  {
    id: 'llm-delivery-engine',
    name: 'Delivery engine for LLM training',
    description: 'Led org-wide packaging and delivery for frontier AI-lab clients: one packaging standard, QA gates and handoffs, from proposal to final deliverable.',
    stat: '10,000+',
    statLabel: 'tasks delivered',
    stages: ['Proposal', 'Packaging standard', 'QA gates', 'Handoffs', 'Final deliverable'],
    tags: ['LLM Training', 'Delivery QA', 'Packaging'],
    category: ['ai'],
    language: 'Python',
    featured: true,
    href: '',
    githubHref: '',
    cluster: 'E',
  },
  {
    id: 'grading-at-scale',
    name: 'Grading at scale',
    description: 'Audited delivered task packages for weak or leaky graders: checks that pass wrong answers or give the answer away.',
    stat: '50,000+',
    statLabel: 'criteria audited',
    stages: ['Sample', 'Ask', 'Group', 'Sweep'],
    tags: ['Grader Audits', 'Rubrics', 'Verifiers'],
    category: ['ai'],
    language: 'Python',
    featured: true,
    href: '',
    githubHref: '',
    cluster: 'E',
  },
  {
    id: 'rl-task-hardening',
    name: 'Hardening RL tasks',
    description: 'Made too-easy RL tasks measure real skill, and acted as calibrated second reviewer on hidden grading checks.',
    stat: '2×',
    statLabel: 'review on hidden checks',
    stages: ['Run', 'Watch', 'Close', 'Keep', 'Check'],
    tags: ['RL Environments', 'Coding Agents', 'Calibration'],
    category: ['ai'],
    language: 'Python',
    featured: true,
    href: '',
    githubHref: '',
    cluster: 'E',
  },
  {
    id: 'cryptoprism-onchain',
    name: 'CryptoPrism On-chain Analytics',
    description: 'BigQuery-based on-chain data pipeline processing 1B+ datapoints across 100+ coins. Real-time market data ingestion, analytics, and ML scoring.',
    stat: '1B+',
    statLabel: 'datapoints / day',
    tags: ['Python', 'BigQuery', 'Cloud Run', 'GitHub Actions'],
    category: ['fintech', 'quant'],
    language: 'Python',
    featured: true,
    href: 'https://cryptoprism.io',
    githubHref: 'https://github.com/CryptoPrism-io/cryptoprism-onchain',
    hideGithub: true,
    image: '/images/projects/cryptoprism-onchain/02-onchain.webp',
    thumb: '/images/thumbs/cryptoprism-onchain.webp',
    gallery: {
      layout: 'wide',
      intro: 'Three screens from the on-chain analytics surface, discovery feed, on-chain primary view, and cross-chain intelligence.',
      images: [
        { src: '/images/projects/cryptoprism-onchain/01-discover.webp', caption: 'Discover, AI-powered surfacing of on-chain activity (whale accumulation, DeFi TVL anomalies, L2 capital inflows) before they hit consumer feeds.' },
        { src: '/images/projects/cryptoprism-onchain/02-onchain.webp', caption: 'On-chain primary view, exchange flow, supply distribution, UTXO age bands, and whale transactions in one consolidated dashboard.' },
        { src: '/images/projects/cryptoprism-onchain/03-cross-chain.webp', caption: 'Cross-chain intelligence, capital flow, bridge activity, and L1↔L2 movement reconciliation across chains.' },
      ],
    },
    reportHref: '/reports/onchain-architecture.html',
    cluster: 'A',
  },
  {
    id: 'cryptoprism-api',
    name: 'CryptoPrism API',
    description: 'FastAPI microservices backend deployed on Cloud Run. Serves analytics data, portfolio management, and trading endpoints.',
    stat: '<50ms',
    statLabel: 'p99 latency',
    tags: ['Python', 'FastAPI', 'Cloud Run', 'PostgreSQL', 'Redis'],
    category: ['fintech', 'tools'],
    language: 'Python',
    featured: true,
    href: 'https://cryptoprism.io',
    githubHref: 'https://github.com/CryptoPrism-io/cryptoprism-api',
    hideGithub: true,
    image: '/images/projects/cryptoprism-api/01-dashboard.webp',
    thumb: '/images/thumbs/cryptoprism-api.webp',
    gallery: {
      layout: 'wide',
      intro: 'The consumer-facing dashboard powered by the API, the primary integration target for downstream products.',
      images: [
        { src: '/images/projects/cryptoprism-api/01-dashboard.webp', caption: 'CryptoPrism dashboard, AI-native crypto analytics. Smarter scans, faster decisions. The flagship product the API serves.' },
      ],
    },
    cluster: 'A',
  },
  {
    id: 'timesfm-trading-bot',
    name: 'TimesFM 100-Coin Trading Bot',
    description: "Fine-tuned Google TimesFM on a CPU-only VM, with no GPUs, and ran its signals live on Binance across 100 coins in 4 tiers.",
    stat: '100',
    statLabel: 'coins tracked',
    tags: ['Python', 'TimesFM', 'Binance API', 'BigQuery'],
    category: ['quant', 'ai'],
    language: 'Python',
    featured: true,
    href: 'https://github.com/CryptoPrism-io/times-fm-100-coin-bot',
    githubHref: 'https://github.com/CryptoPrism-io/times-fm-100-coin-bot',
    image: '/images/projects/timesfm-trading-bot/01-tier1-wide-swing.webp',
    thumb: '/images/thumbs/timesfm-trading-bot.webp',
    gallery: {
      layout: 'wide',
      intro: "Five reports from the actual c3 OOS validation run (Apr 1-19, 2026) plus a live PnL snapshot. All numbers are pulled from the bot's Postgres state, no synthetic data.",
      images: [
        { src: '/images/projects/timesfm-trading-bot/01-tier1-wide-swing.webp', caption: 'Tier 1, Wide Swing config. DEPLOY verdict. $+1,148 net P&L · 65.0% win rate · 2.16 profit factor · -3.0% max drawdown across 226 trades.' },
        { src: '/images/projects/timesfm-trading-bot/02-tier2-long-only.webp', caption: 'Tier 2, Long-only config (calibrated after T2 short-side losses). DEPLOY. $+412 · 65.4% win · 2.02 PF · 81 trades dominated by ZEC and TAO.' },
        { src: '/images/projects/timesfm-trading-bot/03-tier3-momentum.webp', caption: 'Tier 3, Momentum config. REVIEW (small sample). $+162 across 39 trades · ALGO carries >80% of P&L; flagged for ALGO-only review before scale.' },
        { src: '/images/projects/timesfm-trading-bot/04-tier4-patience.webp', caption: 'Tier 4, Patience config. BLOCK verdict. 1,617 trades, $0 net, 1.15 PF. Dedicated T4 model required before deployment, honest negative result.' },
        { src: '/images/projects/timesfm-trading-bot/05-live-pnl-apr24.webp', caption: 'Live PnL · Apr 24, 2026, production trade book showing realized vs forecast PnL gap analysis across the c3 deployment.' },
      ],
    },
    reportHref: '/reports/timesfm-report.html',
    cluster: 'A',
  },
  {
    id: 'cryptoprism-news-fetcher',
    name: 'CryptoPrism news pipeline',
    description: 'Live pipeline that collects crypto news from a self-hosted open-source aggregator every 30 minutes, scores each article with FinBERT and maps it to coins. It writes one row of news features per coin per day for the CryptoPrism ranking models.',
    stat: '30 min',
    statLabel: 'news ingest cycle',
    tags: ['Python', 'FinBERT', 'PostgreSQL', 'GitHub Actions', 'AWS EC2'],
    category: ['quant', 'ai'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: 'https://github.com/CryptoPrism-io/CryptoPrism-News-Fetcher',
    image: '/images/projects/news-fetcher-cover.webp',
    stages: ['Ingest', 'Score', 'Map to coins', 'Daily features'],
    cluster: 'A',
  },
  {
    id: 'cryptoprism-return-models',
    name: 'CryptoPrism return-ranking models',
    description: 'LightGBM models that rank crypto coins each day by their expected 3-day move, gated by a rule-based market regime detector. A research model: inference runs daily, but the clean rolling backtests lost money.',
    stat: '3-day',
    statLabel: 'ranking horizon',
    tags: ['Python', 'LightGBM', 'PyTorch', 'PostgreSQL'],
    category: ['quant', 'ai'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: 'https://github.com/CryptoPrism-io/CryptoPrism-News-Fetcher',
    stages: ['3-day label', 'Residual and cross-coin features', 'LightGBM ranking', 'Regime gate'],
    reportHref: '/reports/ml-signal-architecture.html',
    reports: [
      { label: 'ML architecture (April 2026)', href: '/reports/ml-signal-architecture.html' },
    ],
    cluster: 'A',
  },
  {
    id: 'trishula-paper-trading',
    name: 'Trishula paper-trading bot',
    description: 'Long/short bot that traded the top and bottom 15 coin scores on the Binance futures testnet for about two weeks. Rolling out-of-sample backtests did not beat holding BTC, so it stayed paper only.',
    stat: '-0.8%',
    statLabel: 'testnet return, BTC +7%',
    tags: ['Python', 'ccxt', 'Binance testnet', 'Backtesting'],
    category: ['quant'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: 'https://github.com/CryptoPrism-io/CryptoPrism-News-Fetcher',
    stages: ['Signals in', 'Regime gate', 'Positions', 'Exits', 'Log and report'],
    reportHref: '/reports/trishula-pnl.html',
    reports: [
      { label: 'Trading playbook', href: '/reports/trading-playbook.html' },
      { label: 'Q4 backtest (in sample)', href: '/reports/q4-backtest.html' },
      { label: 'Trishula PnL', href: '/reports/trishula-pnl.html' },
    ],
    cluster: 'A',
  },
  {
    id: 'pratyaksha',
    name: 'Pratyaksha',
    description: 'AI-powered cognitive journaling platform with 4-agent AI pipeline. Transforms raw thoughts into actionable self-insight through real-time analysis.',
    stat: '4',
    statLabel: 'AI agents',
    tags: ['React', 'Express', 'LangChain', 'Firebase'],
    category: ['ai', 'web'],
    language: 'TypeScript',
    featured: true,
    href: 'https://ai-becoming.web.app',
    githubHref: 'https://github.com/CryptoPrism-io/pratyaksha',
    image: '/images/projects/pratyaksha/02-soul-mapping.webp',
    thumb: '/images/thumbs/pratyaksha.webp',
    gallery: {
      layout: 'mobile',
      intro: 'Five screens from the "Becoming" cognitive-mirror experience, soul mapping, journaling, conversational analysis, and the visual identity.',
      images: [
        { src: '/images/projects/pratyaksha/01-journal-chat.webp', caption: 'Journal-as-conversation, speak to your past entries through a context-aware AI that has read your full history.' },
        { src: '/images/projects/pratyaksha/02-soul-mapping.webp', caption: 'Soul mapping, visual cartography of recurring patterns, emotional valences, and identity threads across months of journaling.' },
        { src: '/images/projects/pratyaksha/03-detailed-log.webp', caption: 'Detailed log, granular timeline of journal entries with sentiment markers and AI-derived themes.' },
        { src: '/images/projects/pratyaksha/04-cover-art-a.webp', caption: 'Visual identity, generative cover artwork in the Becoming aesthetic.' },
        { src: '/images/projects/pratyaksha/05-cover-art-b.webp', caption: 'Visual identity, alternate generative cover.' },
      ],
    },
    cluster: 'C',
  },
  {
    id: 'gyanmarg',
    name: 'GyanMarg',
    description: 'EdTech learning management platform with real-time sync, educational content delivery, and adaptive learning paths.',
    stat: 'Live',
    statLabel: 'platform',
    tags: ['React', 'Firebase', 'TypeScript'],
    category: ['web'],
    language: 'TypeScript',
    featured: true,
    href: 'https://ai-polymind.web.app',
    githubHref: 'https://github.com/CryptoPrism-io/gyanmarg',
    image: '/images/projects/gyanmarg/04-visualizations.webp',
    thumb: '/images/thumbs/gyanmarg.webp',
    gallery: {
      layout: 'wide',
      intro: 'Four screens from the GyanMarg adaptive learning platform, chapter timeline, library, scroll-based reading, and visualization workspace.',
      images: [
        { src: '/images/projects/gyanmarg/01-chapters.webp', caption: 'Chapter timeline, adaptive sequencing of curriculum chapters, progress markers, and recommended next steps.' },
        { src: '/images/projects/gyanmarg/02-library.webp', caption: 'Library, searchable corpus of materials, tagged by subject and difficulty.' },
        { src: '/images/projects/gyanmarg/03-scroll.webp', caption: 'Scroll reader, long-form reading view with inline questions and highlights synced across devices.' },
        { src: '/images/projects/gyanmarg/04-visualizations.webp', caption: 'Visualization workspace, interactive diagrams generated from textual content for STEM topics.' },
      ],
    },
    cluster: 'C',
  },
  {
    id: 'ai-bharatverse',
    name: 'AI Bharatverse',
    description: 'Interactive AI-powered platform for exploring the history of India. Built for Times of India as a 6-month fractional engagement.',
    stat: '6mo',
    statLabel: 'delivery',
    tags: ['React', 'LangChain', 'Python', 'AI/LLM'],
    category: ['ai', 'web'],
    language: 'TypeScript',
    featured: false,
    href: '',
    githubHref: '',
    image: '/images/projects/ai-bharatverse/01-landing.webp',
    thumb: '/images/thumbs/ai-bharatverse.webp',
    gallery: {
      layout: 'wide',
      intro: 'Four screens from the AI Bharatverse experience for Times of India, landing, conversational exploration, long-form deep dive, and the editorial fact-check console used by historians.',
      images: [
        { src: '/images/projects/ai-bharatverse/01-landing.webp', caption: 'Landing page, editorial hero with conversational AI preview card showing a Vijayanagara query with primary-source citations.' },
        { src: '/images/projects/ai-bharatverse/02-conversation.webp', caption: 'Conversational Exploration, Battle of Panipat thread with AI responses framed as scholarly cards, citation chips, and follow-up suggestions.' },
        { src: '/images/projects/ai-bharatverse/03-mauryan-deepdive.webp', caption: 'Mauryan Empire deep dive, long-form article generated by AI, reviewed by Prof. Romila Thapar, with floating "Ask Bharatverse" inquiry card.' },
        { src: '/images/projects/ai-bharatverse/04-factcheck-console.webp', caption: 'Editorial Fact-Check Console, internal tool with semantic underlines (verified / low-confidence / flagged), citation verification, AI reasoning trace.' },
      ],
    },
    cluster: 'C',
  },
  {
    id: 'kari',
    name: 'Kari and the Lost Shrines',
    description: "Mobile game for Isha Foundation, explore Indian temples, collect lost relics. 50,000+ downloads, 4.5+ rating on both stores.",
    stat: '50K+',
    statLabel: 'downloads',
    tags: ['Unity', 'C#', 'Mobile'],
    category: ['tools'],
    language: 'C#',
    featured: true,
    href: 'https://apps.apple.com/us/app/kari-and-the-lost-shrines/id1561474376',
    githubHref: '',
    image: '/images/projects/kari/01-collect-relics.webp',
    thumb: '/images/thumbs/kari.webp',
    gallery: {
      layout: 'mobile',
      intro: 'Promotional captures from Kari: Lost Shrines, 2D side-scrolling exploration with light-puzzle mechanics, Indian mythology art direction.',
      images: [
        { src: '/images/projects/kari/01-collect-relics.webp', caption: 'Help Kari in his quest to collect relics, Nataraja-inspired protagonist on a glowing platform, dynamic light cone gameplay.' },
        { src: '/images/projects/kari/02-restore-shrines.webp', caption: 'Blazing a trail to restore ravaged shrines, relic collection prompts unlock teleport to the next shrine in the level.' },
      ],
    },
    cluster: 'C',
  },
  {
    id: 'ai-product-analyst',
    name: 'AI Product Analyst',
    description: 'Turning cookieless analytics into evidence-backed product decisions. Live experiment, currently testing with founder products.',
    stat: '3',
    statLabel: 'design partners',
    tags: ['Plausible', 'AI/LLM', 'Analytics'],
    category: ['ai', 'tools'],
    language: 'TypeScript',
    featured: false,
    href: '',
    githubHref: '',
    internalHref: '/resources/analytics',
    cluster: 'C',
  },
  {
    id: 'trinetry-erp',
    name: 'Trinetry ERP/CRM',
    description: 'Custom ERP/CRM system for SME manufacturing and distribution. Automated invoicing, inventory management, and client outreach with agentic AI workflows.',
    stat: 'Agentic',
    statLabel: 'AI workflows',
    tags: ['Python', 'React', 'PostgreSQL', 'AI/Agents'],
    category: ['tools', 'ai'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    image: '/images/projects/trinetry-erp/01-mission-control.webp',
    thumb: '/images/thumbs/trinetry-erp.webp',
    gallery: {
      layout: 'wide',
      intro: 'Four screens illustrating the agentic AI surface, Mission Control, autonomous decision audit trail, AI-augmented inventory, and progressive trust configuration.',
      images: [
        { src: '/images/projects/trinetry-erp/01-mission-control.webp', caption: 'Mission Control, real-time autonomous action stream, three agent status cards (Invoice/Reorder/Outreach), low-confidence escalations queue.' },
        { src: '/images/projects/trinetry-erp/02-decision-detail.webp', caption: 'Decision Detail · Smart Reorder, full chain-of-thought audit trail showing tool calls, confidence aggregation, and the resulting purchase order.' },
        { src: '/images/projects/trinetry-erp/03-inventory-ai.webp', caption: 'Inventory + AI Forecast, 8-row stock grid with reorder/safety threshold ticks, plus 30-day demand forecast and supplier comparison.' },
        { src: '/images/projects/trinetry-erp/04-progressive-trust.webp', caption: 'Progressive Trust, 12-week autonomy timeline, per-agent confidence threshold sliders, granular scope controls per workflow.' },
      ],
    },
    cluster: 'B',
  },
  {
    id: 'cryptoprism-dashboard',
    name: 'CryptoPrism Dashboard',
    description: 'React-based analytics dashboard for crypto portfolio tracking and market visualization.',
    stat: '1K+',
    statLabel: 'coins tracked',
    stages: ['Portfolio tracking', 'Market visualization'],
    tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
    category: ['fintech', 'web'],
    language: 'TypeScript',
    featured: false,
    href: 'https://cryptoprism.io',
    githubHref: 'https://github.com/CryptoPrism-io/cryptoprism-dashboard',
    hideGithub: true,
    image: '/images/projects/cryptoprism-landing.webp',
  },
  {
    id: 'fxsaarthi',
    name: 'FxSaarthi',
    description: 'Professional forex session dashboard tracking the four major sessions (Sydney, Tokyo, London, NY) with real-time pair coverage and session overlap analytics.',
    stat: '28',
    statLabel: 'forex pairs',
    tags: ['Python', 'OANDA API', 'TypeScript', 'React'],
    category: ['fintech', 'tools'],
    language: 'TypeScript',
    featured: false,
    href: '',
    githubHref: '',
    image: '/images/projects/fxsaarthi/01-saarthi.webp',
    thumb: '/images/thumbs/fxsaarthi.webp',
    gallery: {
      layout: 'wide',
      intro: 'The Saarthi AI conversational surface for FX traders.',
      images: [
        { src: '/images/projects/fxsaarthi/01-saarthi.webp', caption: 'Saarthi AI, conversational FX analysis with context-aware market reads and pair-specific guidance.' },
      ],
    },
    cluster: 'A',
  },
  {
    id: 'pgg-erp',
    name: 'PGG ERP',
    description: 'Enterprise resource planning system for a manufacturing operation. Inventory, production scheduling, vendor reconciliation, and finance close.',
    stat: '7',
    statLabel: 'end-to-end operations',
    tags: ['Python', 'PostgreSQL', 'React'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    image: '/images/projects/pgg-erp/01-sales-dashboard.webp',
    thumb: '/images/thumbs/pgg-erp.webp',
    gallery: {
      layout: 'wide',
      intro: 'Four screens from the production GST invoicing system serving Pune Global Group, Express + EJS + Prisma + PostgreSQL on Cloud Run.',
      images: [
        { src: '/images/projects/pgg-erp/01-sales-dashboard.webp', caption: 'Sales Invoice Dashboard, FY 2025-26 with KPI strip (receivables, payables, overdue), filterable invoice table with GST type pills.' },
        { src: '/images/projects/pgg-erp/02-new-invoice-form.webp', caption: 'Create Tax Invoice form, auto-numbered INV-2526-185, customer typeahead, line items with live CGST/SGST split, Decimal.js totals.' },
        { src: '/images/projects/pgg-erp/03-tax-invoice-pdf.webp', caption: 'A4 Tax Invoice PDF preview, Indian GST-compliant 14-column line item table, totals breakdown, amount in words, bank details.' },
        { src: '/images/projects/pgg-erp/04-receivables-ledger.webp', caption: 'Receivables Ledger, customer-grouped outstanding balances with inline payment recording (NEFT/UPI/cash), aging breakdown.' },
      ],
    },
    cluster: 'B',
  },
  {
    id: 'pgg-crm',
    name: 'PGG CRM',
    description: 'Customer relationship and outreach platform built alongside the ERP, pipeline tracking, automated client communication, and deal-stage analytics.',
    stat: '12',
    statLabel: 'CRUD + pipeline ops',
    tags: ['Python', 'PostgreSQL', 'React'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    image: '/images/projects/pgg-crm/01-pipeline-kanban.webp',
    thumb: '/images/thumbs/pgg-crm.webp',
    gallery: {
      layout: 'wide',
      intro: 'Four screens from the live PGG Outreach CRM, generated from the production EJS templates and Express routes.',
      images: [
        { src: '/images/projects/pgg-crm/01-pipeline-kanban.webp', caption: 'Lead Pipeline Kanban, six-stage flow from NEW to WON/LOST with ICP score rings, vertical badges, and source chips.' },
        { src: '/images/projects/pgg-crm/02-lead-detail-sales-intel.webp', caption: 'Lead Detail · Sales Intel tab, procurement signals, competitor footprint, news events, and AI-recommended outreach action.' },
        { src: '/images/projects/pgg-crm/03-quote-builder-pdf.webp', caption: 'Quote Builder with live A4 PDF preview, 18 rate cards, dynamic line items with HSN codes, Puppeteer-rendered output.' },
        { src: '/images/projects/pgg-crm/04-outreach-composer.webp', caption: 'Outreach Composer, dual editor for Email (Resend) and WhatsApp (Baileys), filtered segment of 47 leads, live delivery tracking.' },
      ],
    },
    cluster: 'B',
  },
  {
    id: 'cryptoprism-db',
    name: 'CryptoPrism DB',
    description: 'Daily 1,000-coin OHLCV ingestion with 130+ technical indicators across a 3-database Postgres cluster. The market-data foundation every CryptoPrism product reads from.',
    stat: '1,000',
    statLabel: 'coins daily',
    stages: ['Daily OHLCV ingestion', '130+ technical indicators', '3-database Postgres cluster'],
    tags: ['Python', 'PostgreSQL', 'Indicators'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    htmlHref: '/projects/cryptoprism-db.html',
    cluster: 'D',
  },
  {
    id: 'cryptoprism-db-h',
    name: 'CryptoPrism DB-H',
    description: 'Second-generation data layer built on the DB learnings, migration tooling, QA telemetry, and a monitored pipeline for the daily market-data batch.',
    stat: 'Daily',
    statLabel: 'monitored batch',
    tags: ['Python', 'SQL', 'Automation'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    htmlHref: '/projects/cryptoprism-db-h.html',
    stages: ['Migration tooling', 'QA telemetry', 'Monitored pipeline'],
    cadence: 'daily',
    cluster: 'D',
  },
  {
    id: 'cryptoprism-screener',
    name: 'CryptoPrism Screener',
    description: 'Rule-based market screener that turned the raw DB indicators into actionable token signals, the precursor to the ML-driven scoring that replaced it.',
    stat: 'Signal',
    statLabel: 'rules engine',
    tags: ['Python', 'SQL', 'Screener'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    htmlHref: '/projects/cryptoprism-screener.html',
    stages: ['DB indicators', 'Screening rules', 'Token signals'],
    cluster: 'D',
  },
  {
    id: 'cryptoprism-socials',
    name: 'CryptoPrism Socials',
    description: 'Content automation for the crypto brand: Instagram scheduling, AI captions and a 10-workflow posting pipeline. Internal, with no website of its own.',
    stat: '10',
    statLabel: 'posting workflows',
    tags: ['Python', 'Automation', 'Instagram'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    htmlHref: '/projects/cryptoprism-socials.html',
    cluster: 'D',
  },
  {
    id: 'cryptoprism-news-backtest',
    name: 'Sentiment Backtest Engine',
    description: 'Backtest harness that scored news-sentiment signals against historical price action to size whether automated spot trading was viable before a single trade ran.',
    stat: 'Signal',
    statLabel: 'backtest harness',
    tags: ['Python', 'Sentiment', 'Backtest'],
    category: ['quant'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    htmlHref: '/projects/backtest.html',
    stages: ['Sentiment signals', 'Historical prices', 'Scored before any trade'],
    cluster: 'D',
  },
  {
    id: 'forex-data-pipeline',
    name: 'Forex Data Pipeline',
    description: 'OANDA-backed forex market-data pipeline with scheduled collection, gap detection, and monitoring alerts, powering the FX session dashboards.',
    stat: '28',
    statLabel: 'FX pairs',
    tags: ['Python', 'OANDA API', 'Scheduler'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    htmlHref: '/projects/forex-pipeline.html',
    cluster: 'D',
  },
  {
    id: 'forexfactory-scraper',
    name: 'ForexFactory Calendar Scraper',
    description: 'Scheduled scraper pulling the ForexFactory economic calendar, red-folder events, impact ratings, and forecast-vs-actual data into the pipeline for event-aware signals.',
    stat: 'Scheduled',
    statLabel: 'event calendar',
    tags: ['Python', 'Scraping', 'Forex'],
    category: ['tools'],
    language: 'Python',
    featured: false,
    href: '',
    githubHref: '',
    htmlHref: '/projects/forexfactory-scraper.html',
    stages: ['Red-folder events', 'Impact ratings', 'Forecast vs actual'],
    cadence: 'scheduled',
    cluster: 'D',
  },
];

export const featuredProjects = projects.filter(p => p.featured);

/** Where a project's card links: an internal page, a static deep-dive file, or its case page. */
export function projectHref(p: Project): string {
  return p.internalHref ?? p.htmlHref ?? `/projects/${p.id}`;
}

/** Every project shown on /work: the ones filed under a cluster. */
export const clusteredProjects = projects.filter((p) => p.cluster);

export function getProjectsByCluster(cluster: ClusterId): Project[] {
  return projects.filter((p) => p.cluster === cluster);
}

export function getAllClusteredProjects(): Array<{ cluster: ClusterId; projects: Project[] }> {
  return CLUSTER_ORDER.map((cluster) => ({
    cluster,
    projects: getProjectsByCluster(cluster),
  }));
}
