// Ten anonymised LLM-training tasks from a ~5,000-task delivery to a frontier AI-lab client.
// Shown with permission. Client, company, product, repository and protocol names are removed;
// solutions, reference answers and grading checks are withheld so the tasks stay useful.

export type TaskSetting = "agent-with-tools" | "files-in-files-out";

export interface ShowcaseTask {
  id: string;
  title: string;
  domain: string;
  role: string;
  setting: TaskSetting;
  brief: string;
  whyHard: string[];
  deliverables: string[];
  grading: string;
  /** Scores of the same frontier model on 4 independent attempts; a full pass is exactly 1.0. */
  modelScores: [number, number, number, number];
}

export const SHOWCASE_INTRO = {
  source: "A delivery of about 5,000 tasks for a frontier AI-lab client",
  model: "The same strong frontier model ran every task 4 times. A run only counts as a pass when it scores exactly 1.0.",
  withheld: "Solutions, reference answers and grading checks are withheld. Names of the client, companies, people, products, repositories and protocols are removed.",
};

export const QA_GATES = [
  "Instruction is self-contained: every rule the grader uses is in the task or its files",
  "Reference solution runs end to end and scores 1.0",
  "Graders reject known-wrong answers, not just accept the right one",
  "No leaks: the answer cannot be read off the task text or file names",
  "Difficulty measured on a frontier model, 4 attempts, before the task ships",
];

export const SHOWCASE_TASKS: ShowcaseTask[] = [
  {
    id: "merge-window",
    title: "A green review is not a green light",
    domain: "Software delivery",
    role: "Release manager",
    setting: "agent-with-tools",
    brief:
      "A merge window across eight repositories and twelve open pull requests. The review page shows most of them as approved, but only a few may land. The agent must work out, as of a fixed moment, which pull requests meet every landing rule, merge only those, and record a reason code for each one it holds.",
    whyHard: [
      "The approved badge is a trap: approval must be the reviewer's latest verdict and on the current head commit",
      "Merge holds are written as free-text dates in pull request descriptions, with time-zone rules",
      "Status checks must be read as the latest result per check, not any result",
    ],
    deliverables: ["Merges on the live repositories", "A CSV register with reasons per pull request"],
    grading: "A judge rubric over the final state of the repositories and the register, plus a gate on unwanted side effects.",
    modelScores: [0.83, 0.77, 0.8, 0.93],
  },
  {
    id: "kyc-owner-audit",
    title: "Every account owner has passed KYC",
    domain: "Banking compliance",
    role: "Compliance analyst",
    setting: "agent-with-tools",
    brief:
      "Before a quarterly anti-money-laundering review, a spot check found a joint account owner with no approved identity check. The agent works inside a neobank's tools (database, wiki, chat, tickets, email) to check every account, find each owner without approved KYC, and report back so compliance can act without redoing the work.",
    whyHard: [
      "The governing policy is not named; the agent has to find it in the wiki and apply all of it, not only the example in the request",
      "Joint accounts and multiple applications per person make naive joins over- or under-count",
      "The reply has to be usable: counts, the exact account and person IDs, and the right follow-up in the right tool",
    ],
    deliverables: ["A reply to the compliance lead", "Ticket and email follow-ups"],
    grading: "An agent-as-judge rubric that checks the numbers and IDs against the data and the actions taken in each tool.",
    modelScores: [0, 0, 0.63, 0.85],
  },
  {
    id: "ach-hold-schedule",
    title: "Are bank transfers releasing funds too early?",
    domain: "Payments operations",
    role: "Financial analyst",
    setting: "agent-with-tools",
    brief:
      "Operations suspects some inbound bank pulls free up money before the hold policy allows. The agent reads the hold policy in the wiki, then checks 90 days of pulls in the database against it and reports which releases were early, using the tickets and chat history for context.",
    whyHard: [
      "The policy page has redacted worked examples; the agent must say what can and cannot be recovered instead of guessing",
      "Business-day counting, cut-off times and holidays decide the answer",
      "Several tables look relevant; only one records the promise the release should be judged against",
    ],
    deliverables: ["One JSON object with the requested fields"],
    grading: "A judge rubric that checks each field against the data and penalises invented tickets or figures.",
    modelScores: [0.44, 0.42, 0.27, 0.42],
  },
  {
    id: "rfp-partner-screen",
    title: "Pick a teaming partner for a public tender",
    domain: "Marketing and bids",
    role: "Capture manager",
    setting: "files-in-files-out",
    brief:
      "A firm is bidding as prime on a tourism board's marketing tender and needs a partner. From an analyst's dossier (notes, reference calls, awards, staff rosters, lot plan, tender excerpt and an agreed scoring grid), screen every researched firm, score the ones that qualify, and recommend who to approach.",
    whyHard: [
      "Qualification rules and scoring rules live in different documents and interact",
      "Reference calls and awards have dates and conditions that decide whether they count",
      "The lot plan includes firms that were never researched; they must be reported, not scored",
    ],
    deliverables: ["Partner register (CSV)", "Lot pairing register (CSV)", "Headline numbers (JSON)"],
    grading: "Exact checks on every register row and headline number, plus format checks.",
    modelScores: [0, 0, 0, 0],
  },
  {
    id: "alert-routing-audit",
    title: "Does every alert reach someone on call?",
    domain: "Site reliability",
    role: "SRE lead",
    setting: "files-in-files-out",
    brief:
      "A newly inherited paging setup has never been checked against the on-call handbook, and the incident board will not accept the platform's own dashboard. From a routing export, rota roster, waivers, a coverage table and a log of uncovered windows, audit every alert route by service area and explain the findings.",
    whyHard: [
      "The handbook, not the export, decides compliance; the export's own flags are wrong in places",
      "Waivers and capped responder depth create exceptions that must be applied exactly",
      "Control totals from the extract must reconcile with the audited routes",
    ],
    deliverables: ["Findings table (CSV)", "On-call memo (Markdown)", "Totals (JSON)"],
    grading: "Row-level checks on the table, exact totals, and a judge rubric on the memo's reasoning.",
    modelScores: [0.12, 0.12, 0.12, 0.12],
  },
  {
    id: "branch-protection-audit",
    title: "Which repositories break branch protection?",
    domain: "Security engineering",
    role: "DevSecOps engineer",
    setting: "files-in-files-out",
    brief:
      "A security review is next week. From a repository register, branch settings, CI-migration waivers, CI timing stats and a month of push logs, find every in-scope repository that breaks the protection policy, name its single finding, and explain each finding type in a memo.",
    whyHard: [
      "Only production-critical repositories are in scope, and some waivers have expired",
      "The policy defines what counts as a push; duplicates in the log must be removed first",
      "Each repository gets exactly one finding, chosen by the policy's order of precedence",
    ],
    deliverables: ["Audit table (CSV)", "Memo (Markdown)", "Counts (JSON)"],
    grading: "Exact checks on every row and count, and a rubric on the memo's named examples.",
    modelScores: [1, 0.35, 0.35, 0.26],
  },
  {
    id: "booth-safety",
    title: "Safety sign-off for a school showcase",
    domain: "Education and facilities",
    role: "Faculty safety reviewer",
    setting: "files-in-files-out",
    brief:
      "Clubs are building escape-room booths for a school showcase. Using the walkthrough records, the list of active designs, a catalogue of hired prefab shells, the site services list and the crew roster, approve, conditionally approve or reject each active module under the current facilities policy, citing the clause that decided it.",
    whyHard: [
      "Walkthroughs repeat some modules; only the latest record of an active design counts",
      "Blank measurements must be filled from the shell catalogue the way the policy says",
      "Last year's note uses an old policy version and must be ignored",
    ],
    deliverables: ["Adjudications (CSV)", "Counts (JSON)"],
    grading: "Exact checks on each verdict, clause and fix, and on the totals.",
    modelScores: [0, 0, 0, 0],
  },
  {
    id: "debt-avalanche",
    title: "A debt payoff plan a family can follow",
    domain: "Personal finance",
    role: "Credit counsellor",
    setting: "files-in-files-out",
    brief:
      "A couple will put an extra 500 a month toward their debts. Build an avalanche payoff plan month by month across cards with deferred-interest promotions, cash-advance balances, daily interest with corrected notices, and rates that reset with a forecast index. Compare it with paying minimums only.",
    whyHard: [
      "Each card type has its own payment allocation and interest rules",
      "Rate resets change the charge but not the payoff order",
      "Small rounding or ordering mistakes compound over dozens of months",
    ],
    deliverables: ["Workbook with Plan, Monthly and MinimumOnly sheets", "Checkpoints and allocation audit (JSON)"],
    grading: "Exact checks on payoff months, interest totals and monthly checkpoints.",
    modelScores: [0, 0, 0, 0],
  },
  {
    id: "visit-window",
    title: "Clinical trial visit-window deviations",
    domain: "Clinical research",
    role: "Clinical data manager",
    setting: "files-in-files-out",
    brief:
      "At a data cut, every trial subject must be placed against the protocol's visit schedule. The sponsor will not accept the data system's own window flags. From visit exports, site closures, dosing logs, dated clarification notes and a query log, report deviations by region and explain which clarification notes were acted on.",
    whyHard: [
      "Clarification notes filed after the visits can change the answer, but only some are valid",
      "Site closures and dosing dates shift visit windows",
      "Totals must reconcile with the control totals sent with the extract",
    ],
    deliverables: ["Deviations by region (CSV)", "Compliance summary (Markdown)", "Totals (JSON)"],
    grading: "Exact checks on counts and deviation days, and a rubric on the note-by-note reasoning.",
    modelScores: [0.18, 0.18, 0.12, 0.18],
  },
  {
    id: "limitation-register",
    title: "Which charges are still in time?",
    domain: "Legal",
    role: "Litigation analyst",
    setting: "files-in-files-out",
    brief:
      "Reconstruct whether each count is still within its limitation period on a review date, using three source records. Sealed charges can preserve a count with no public filing. Deliver a register, a summary, and a reusable command-line tool that rebuilds and verifies the reports.",
    whyHard: [
      "Tolling and timing rules stack; the effective entry for each count must be identified",
      "The tool must validate inputs, write outputs safely and transactionally, and have a verify-only mode",
      "Every report must match exactly, cell by cell",
    ],
    deliverables: ["Python CLI", "Summary (Markdown)", "Register (CSV)", "Roll-up (JSON)"],
    grading: "38 automated tests on the tool's behaviour plus exact checks on every report.",
    modelScores: [0, 0, 0, 0],
  },
];

export function fullPasses(t: ShowcaseTask): number {
  return t.modelScores.filter((s) => s === 1).length;
}

export function bestScore(t: ShowcaseTask): number {
  return Math.max(...t.modelScores);
}
