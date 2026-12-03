import type { CaseStudyContent } from './types';

export const gradingAtScale: CaseStudyContent = {
  slug: 'grading-at-scale',
  cluster: 'E',
  archetype: 'Evaluation Lead',
  oneLineTagline: 'Auditing 1,000+ task packages and 50,000+ grading criteria to find graders that pass wrong answers.',
  leadershipLens: {
    call: 'Audit the graders themselves, not just the tasks they grade.',
    bet: 'Most bad training signal comes from a small number of repeating grader weaknesses.',
    tradeoff: 'Slower first passes in exchange for a checklist reviewers could reuse.',
    outcome: 'Weak and leaky graders were found and sent back for fixing before they reached clients.',
    coordinated: 'Task authors, reviewers and delivery leads across teams.',
    nextStep: 'Turn recurring findings into checks that run before a package ships.',
  },
  exhibit: {
    title: 'Two questions for every grading criterion',
    stages: [
      { label: 'Sample', note: 'Take delivered packages.' },
      { label: 'Ask', note: 'Two questions for each grading criterion.' },
      { label: 'Group', note: 'What fails falls into a short list of repeating shapes.' },
      { label: 'Sweep', note: 'Check every package for those shapes.' },
    ],
    checksTitle: 'What fails a grader',
    checks: [
      { label: 'Would a wrong or lazy answer still pass?', verdict: 'weak', state: 'fail' },
      { label: 'Does the task text reveal the check?', verdict: 'leaky', state: 'fail' },
    ],
    caption: 'A yes to either question sends the grader back for fixing.',
  },
  sections: [
    {
      number: '01',
      eyebrow: 'Grading at scale',
      title: 'A grader is only useful if it rejects wrong answers',
      blocks: [
        {
          type: 'stats',
          cols: 2,
          items: [
            { label: 'Task packages audited', value: '1,000+' },
            { label: 'Grading criteria audited', value: '50,000+' },
          ],
        },
        {
          type: 'prose',
          heading: 'Problem',
          body: 'LLM-training tasks are only as good as the checks that grade them. A weak grader accepts answers that are wrong. A leaky one gives away what it is looking for. Both teach a model the wrong lesson, quietly.',
        },
        {
          type: 'prose',
          heading: 'Method',
          body: 'Sample delivered packages. For each grading criterion, ask: would a wrong or lazy answer still pass? Does the task text reveal the check? Group what fails into a short list of repeating shapes, then sweep every package for those shapes.',
        },
        {
          type: 'prose',
          heading: 'Result',
          body: 'More than 1,000 task packages and 50,000 grading criteria audited, with weak and leaky graders found and sent back for fixing before they reached clients.',
        },
        {
          type: 'callout',
          tone: 'green',
          title: 'What it shows',
          body: 'I can read evaluation work at volume without losing the detail, and turn one-off findings into a method a team can repeat.',
        },
      ],
    },
  ],
  sourceFile: '',
};
