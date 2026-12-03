import type { CaseStudyContent } from './types';
import type { ClusterId } from '@/data/clusters';
import { cryptoprismOnchain } from './cryptoprism-onchain';
import { cryptoprismApi } from './cryptoprism-api';
import { cryptoprismNewsFetcher, cryptoprismNewsFetcherRelated } from './cryptoprism-news-fetcher';
import { cryptoprismReturnModels, cryptoprismReturnModelsRelated } from './cryptoprism-return-models';
import { trishulaPaperTrading, trishulaPaperTradingRelated } from './trishula-paper-trading';
import { timesfmTradingBot } from './timesfm-trading-bot';
import { fxsaarthi } from './fxsaarthi';
import { pggErp } from './pgg-erp';
import { pggCrm } from './pgg-crm';
import { trinetryErp } from './trinetry-erp';
import { gyanmarg } from './gyanmarg';
import { aiBharatverse } from './ai-bharatverse';
import { pratyaksha } from './pratyaksha';
import { kari } from './kari';
import { gradingAtScale } from './grading-at-scale';
import { rlTaskHardening } from './rl-task-hardening';
import { llmDeliveryEngine } from './llm-delivery-engine';

// Cases get registered here as they're ported (Tasks 7 & 8).
export const caseStudies: Record<string, CaseStudyContent> = {
  'llm-delivery-engine': llmDeliveryEngine,
  'grading-at-scale': gradingAtScale,
  'rl-task-hardening': rlTaskHardening,
  'cryptoprism-onchain': cryptoprismOnchain,
  'cryptoprism-api': cryptoprismApi,
  'cryptoprism-news-fetcher': { ...cryptoprismNewsFetcher, related: cryptoprismNewsFetcherRelated },
  'cryptoprism-return-models': { ...cryptoprismReturnModels, related: cryptoprismReturnModelsRelated },
  'trishula-paper-trading': { ...trishulaPaperTrading, related: trishulaPaperTradingRelated },
  'timesfm-trading-bot': timesfmTradingBot,
  'fxsaarthi': fxsaarthi,
  'pgg-erp': pggErp,
  'pgg-crm': pggCrm,
  'trinetry-erp': trinetryErp,
  'gyanmarg': gyanmarg,
  'ai-bharatverse': aiBharatverse,
  'pratyaksha': pratyaksha,
  'kari': kari,
};

export function getCaseStudy(slug: string): CaseStudyContent | undefined {
  return caseStudies[slug];
}

export function getCaseStudiesByCluster(cluster: ClusterId): CaseStudyContent[] {
  return Object.values(caseStudies).filter((c) => c.cluster === cluster);
}

export type { CaseStudyContent } from './types';
export type {
  LeadershipLens,
  CaseStudyBlock,
  CaseStudySection,
  StatBlock,
  FlowBlock,
  TableBlock,
  CalloutBlock,
  ProseBlock,
  TagsBlock,
  Tone,
} from './types';
