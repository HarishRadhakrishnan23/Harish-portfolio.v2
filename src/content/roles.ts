export type Role = "agentic" | "aiml" | "cloud" | "data" | "mldl" | "everything";

export const ROLES: { id: Role; label: string }[] = [
  { id: "agentic", label: "Agentic AI" },
  { id: "aiml", label: "AI & ML" },
  { id: "cloud", label: "Cloud & Data" },
  { id: "data", label: "Data Science" },
  { id: "mldl", label: "ML & DL" },
  { id: "everything", label: "Everything" },
];

export const DEFAULT_ROLE: Role = "everything";

export function matchesRole(tags: Role[], active: Role): boolean {
  return active === "everything" || tags.includes(active);
}
