export type StructuredTask = {
  title: string;
  tags: string[];
  when: string;
  priority: "Low" | "Medium" | "High";
  /** ISO 8601 from model, or null if not inferable */
  dueAt: string | null;
  estimatedMinutes: number | null;
  notes: string | null;
};
