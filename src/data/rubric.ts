// The rubric the home page is graded against: one check per section, in reading order.
// `id` is the section's element id; `label` is the claim the section has to support.
export type CheckState = "pending" | "running" | "pass" | "fail";

export interface RubricCheck {
  id: string;
  label: string;
  claim: string;
}

export const RUBRIC: RubricCheck[] = [
  { id: "role", label: "Role", claim: "Says what he does" },
  { id: "work", label: "Work", claim: "Shows the work" },
  { id: "runs", label: "Hard tasks", claim: "Builds tasks that are hard to pass" },
  { id: "experience", label: "Experience", claim: "Has done it before" },
  { id: "projects", label: "Projects", claim: "Ships his own products" },
];
