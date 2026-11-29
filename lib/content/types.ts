export type AxisSlug = "need" | "will" | "happiness";

export interface WorkEntry {
  /** Arabic title */
  title: string;
  /** Latin / original title */
  latin: string;
  /** approximate date, kept as a string on purpose */
  date: string;
  note?: string;
}

export interface AxisConnection {
  slug: AxisSlug;
  title: string;
  note: string;
}

export interface Quote {
  /** Arabic rendering of the passage (explicitly presented as a translation) */
  text: string;
  /** Original language excerpt when available */
  original?: string;
  /** Precise locus, e.g. "الأخلاق، الجزء الثالث، القضية 9، الشرح" */
  source: string;
  /** true when the Arabic text is a close translation of a documented passage */
  direct: boolean;
}

export interface Philosopher {
  slug: string;
  name: string;
  latin: string;
  fullName: string;
  dates: string;
  period: string;
  era: "ancient" | "modern" | "contemporary";
  eraLabel: string;
  school: string;
  portrait: string;
  portraitAlt: string;
  portraitCredit: string;
  summary: string;
  keywords: string[];
  biography: string[];
  positionTitle: string;
  positionLead: string;
  position: string[];
  arguments: { claim: string; detail: string }[];
  quote: Quote;
  works: WorkEntry[];
  axes: AxisConnection[];
  influences: string[];
  bibliography: { text: string; url?: string }[];
  furtherReading?: string;
}
