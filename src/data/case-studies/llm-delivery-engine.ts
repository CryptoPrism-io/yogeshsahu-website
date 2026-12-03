import type { CaseStudyContent } from './types';

export const llmDeliveryEngine: CaseStudyContent = {
  slug: 'llm-delivery-engine',
  cluster: 'E',
  archetype: 'Delivery Lead',
  oneLineTagline: '10,000+ LLM-training tasks across $30M+ of engagements, from proposal to final package.',
  leadershipLens: {
    call: 'One packaging standard and one set of QA gates for every team.',
    bet: 'Shared standards would speed delivery up, not slow it down.',
    tradeoff: 'Upfront work on standards before the next deadline.',
    outcome: 'The standards and QA gates were adopted across teams.',
    coordinated: 'Delivery teams, reviewers and client-facing leads for frontier AI-lab and AI-research clients.',
    nextStep: 'Feed model stress-test findings into new client proposals.',
  },
  exhibit: {
    title: 'One path for every package',
    stages: [
      { label: 'Proposal', note: 'Scope the engagement.' },
      { label: 'Packaging standard', note: 'One standard for every team.' },
      { label: 'QA gates', note: 'Every package passes before it moves on.' },
      { label: 'Handoffs', note: 'Clear handoffs between teams.' },
      { label: 'Final deliverable', note: '10,000+ tasks delivered.' },
    ],
    caption: 'The delivery path, drawn from the method below.',
  },
  sections: [
    {
      number: '01',
      eyebrow: 'Delivery engine',
      title: 'From proposal to final deliverable, at scale',
      blocks: [
        {
          type: 'stats',
          cols: 2,
          items: [
            { label: 'LLM-training tasks delivered', value: '10,000+' },
            { label: 'Engagement value', value: '$30M+' },
          ],
        },
        {
          type: 'prose',
          heading: 'Problem',
          body: 'Frontier AI-lab and AI-research clients needed large volumes of LLM-training work, delivered on time and to a consistent bar. Several teams were producing it, each packaging and checking work its own way.',
        },
        {
          type: 'prose',
          heading: 'Method',
          body: 'Own the engagement from proposal to final deliverable. Set one packaging standard, QA gates every package passes before it moves on, and clear handoffs between teams. Stress-test current models to find their failure modes, and turn those findings into proposals and new data offerings.',
        },
        {
          type: 'prose',
          heading: 'Result',
          body: 'More than 10,000 tasks delivered across engagements worth over $30M, with the standards and gates adopted across teams.',
        },
        {
          type: 'callout',
          tone: 'green',
          title: 'What it shows',
          body: 'I can run delivery as a system: scope it, set the bar, and keep many people shipping to it.',
        },
      ],
    },
  ],
  sourceFile: '',
};
