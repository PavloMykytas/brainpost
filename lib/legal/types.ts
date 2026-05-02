export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  listItems?: string[];
};

export type LegalDocContent = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  /** Shown in the footer card with mailto */
  contactEmail: string;
  contactBlurb: string;
  /** Background decoration */
  synapseSeed?: number;
};
