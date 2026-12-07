export type ResourceKind =
  | "past-question"
  | "lecture-notes"
  | "slides"
  | "solutions"
  | "textbook"
  | "assignment";

export const RESOURCE_KINDS: { value: ResourceKind; label: string; short: string }[] = [
  { value: "past-question", label: "Past Questions", short: "PQ" },
  { value: "solutions", label: "Solutions", short: "SOL" },
  { value: "lecture-notes", label: "Lecture Notes", short: "NOTES" },
  { value: "slides", label: "Slides", short: "SLIDES" },
  { value: "textbook", label: "Textbooks", short: "BOOK" },
  { value: "assignment", label: "Assignments", short: "ASSG" },
];

export function kindLabel(kind: ResourceKind) {
  return RESOURCE_KINDS.find((k) => k.value === kind)?.label ?? kind;
}

export type College = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  /** css colour used for the college's accent */
  accent: string;
};

export type Department = {
  slug: string;
  collegeSlug: string;
  name: string;
};

export type Course = {
  /** url-safe id, e.g. "coe-252" */
  slug: string;
  /** display code, e.g. "COE 252" */
  code: string;
  title: string;
  departmentSlug: string;
  level: number;
  semester: 1 | 2;
};

export type Resource = {
  id: string;
  courseSlug: string;
  title: string;
  kind: ResourceKind;
  year: number | null;
  fileName: string;
  storedName: string;
  size: number;
  mime: string;
  downloads: number;
  createdAt: string;
};

export type Database = {
  colleges: College[];
  departments: Department[];
  courses: Course[];
  resources: Resource[];
};
