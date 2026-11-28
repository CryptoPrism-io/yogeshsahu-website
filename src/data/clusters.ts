export type ClusterId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface ClusterMeta {
  id: ClusterId;
  slug: string;
  name: string;
  archetype: string;
  thesis: string;
  order: number;
}

export const CLUSTERS: Record<ClusterId, ClusterMeta> = {
  A: {
    id: 'A',
    slug: 'fintech-engineering',
    name: 'Fintech Engineering',
    archetype: 'Founder-Operator',
    thesis:
      'Treated $800/mo Glassnode-class market data as a founder build-vs-buy problem — shipped equivalent intelligence at $30/mo and a live execution layer on top.',
    order: 1,
  },
  B: {
    id: 'B',
    slug: 'enterprise-operations',
    name: 'Enterprise Operations',
    archetype: 'Solution Architect',
    thesis:
      'Owned the architecture and rollout of ERP/CRM systems that real businesses run on — scope, schema, deployment, sign-off.',
    order: 3,
  },
  C: {
    id: 'C',
    slug: 'consumer-and-ai',
    name: 'Consumer & AI Products',
    archetype: 'Product Visionary',
    thesis:
      'Made consumer bets across edtech, cultural AI, civic tech and gaming — chose the audience, the format, and the metric of success.',
    order: 2,
  },
  D: {
    id: 'D',
    slug: 'backend-and-internal-tools',
    name: 'Backend & Internal Tools',
    archetype: 'Data Engineer',
    thesis:
      'The invisible infrastructure — data pipelines, scrapers, backtests, and internal systems with no website, but that the rest of the stack runs on.',
    order: 4,
  },
  E: {
    id: 'E',
    slug: 'ai-training-evaluation',
    name: 'AI Training & Evaluation',
    archetype: 'Delivery & Evaluation Lead',
    thesis:
      'A year leading LLM-training delivery and evaluation QA for frontier AI-lab and AI-research clients. Client names stay private; the methods and numbers do not.',
    order: 0,
  },
};

export const CLUSTER_ORDER: ClusterId[] = ['E', 'A', 'C', 'B', 'D'];

export function getClusterMeta(id: ClusterId): ClusterMeta {
  return CLUSTERS[id];
}
