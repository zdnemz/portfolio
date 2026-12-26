/**
 * Section ids in DOM order. The navbar links, the command palette and the
 * reading-progress rail all walk this array, so order is part of the contract.
 */
export const SECTION_IDS = [
  "top",
  "projects",
  "process",
  "about",
  "services",
  "testimonials",
  "github",
  "faq",
  "contact",
] as const;

/** Sections that remove themselves from the page when they have no content. */
export const OPTIONAL_SECTION_IDS: readonly string[] = ["testimonials", "github"];

export type SectionId = (typeof SECTION_IDS)[number];
