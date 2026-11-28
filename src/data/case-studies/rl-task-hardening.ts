import type { CaseStudyContent } from './types';

export const rlTaskHardening: CaseStudyContent = {
  slug: 'rl-task-hardening',
  cluster: 'E',
  archetype: 'Evaluation Lead',
  oneLineTagline: 'Making too-easy RL tasks hard for the right reasons, and second-reviewing hidden grading checks.',
  leadershipLens: {
    call: 'Raise difficulty by demanding real skill, not by adding tricks.',
    bet: 'A task that strong models solve by shortcut tells you nothing about the model.',
    tradeoff: 'Fewer tasks per week in exchange for tasks that actually measure something.',
    outcome: 'Too-easy RL tasks hardened; calibrated second review on hidden grading checks.',
    coordinated: 'Task authors and first-line reviewers.',
    nextStep: 'Make difficulty checks part of authoring, not a fix after review.',
  },
  sections: [
    {
      number: '01',
      eyebrow: 'Task hardening',
      title: 'Hard for the right reasons',
      blocks: [
        {
          type: 'prose',
          heading: 'Problem',
          body: 'Some RL tasks were too easy. Strong models passed them through shortcuts, so a pass said little about real ability. Making them harder carelessly creates a different problem: tasks that are confusing or unfair instead of difficult.',
        },
        {
          type: 'prose',
          heading: 'Method',
          body: 'Run current models against the task and look at how they pass. Close the shortcut, keep the goal the same, and check the task is still solvable and fairly graded. As second reviewer on hidden grading checks, compare my verdicts with the first reviewer and settle the differences so both of us grade the same way.',
        },
        {
          type: 'prose',
          heading: 'Result',
          body: 'Tasks that separate skilled answers from lucky ones, and hidden checks reviewed by two calibrated graders instead of one.',
        },
        {
          type: 'callout',
          tone: 'green',
          title: 'What it shows',
          body: 'I understand how models fail, not just whether they pass, and I can keep a review team consistent.',
        },
      ],
    },
  ],
  sourceFile: '',
};
