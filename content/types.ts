export type Link = { label: string; href: string };

export type SiteContent = {
  brand: string;
  nav: Link[];
  cta: Link;
  /** Accessible names for the theme toggle: what pressing it does. */
  theme: { toLight: string; toDark: string };
};

/** An image with its accessible label and its height / width, for layouts that place it before it loads. */
export type ImageContent = { src: string; label: string; aspect: number };

/** A section's head block: the h2 and the one line under it. */
export type SectionHead = { head: string; line?: string; /** Small mark after the head, e.g. "©26". */ mark?: string };

export type ContactContent = SectionHead & { email: string; servicesLabel: string; services: string[] };
export type FooterContent = {
  wordmark: string; note: string; toTop: string;
  /** The contact column's one link (mailto). */
  emailLabel: string;
  sectionsLabel: string; contactLabel: string;
  /** Social or profile links; the column is left out while empty (owner: TBD). */
  elsewhereLabel: string; elsewhere: Link[];
};


/** One craft in the hero statement: its list/tab label, the word set in the h1, and its backdrop (absent until the owner sends one). */
export type Craft = { label: string; word: string; visual?: ImageContent };
/** The hero statement (Figma "Hero · big type + craft list (G)"): "lead [word] tail.", one line, two actions, the crafts. */
export type StatementContent = {
  lead: string; tail: string; line: string; primary: Link; secondary: Link;
  listLabel: string;
  /** Glyphs the word scrambles through on each swap. */
  glyphs: string;
  crafts: Craft[];
};

/* Home v4.1 (Figma "Home · 1440 · v4.1", 2026-11-09). */
export type Client = { name: string; viaMedialuv?: boolean };
export type ClientsContent = { label: string; via: string; items: Client[] };
export type Reel = { title: string; image: ImageContent; video?: string };
export type ReelContent = {
  head: string; play: string; pause: string; close: string; prev: string; next: string; nextLabel: string;
  items: Reel[];
};
export type WorkCard = { slug: string; title: string; sub: string; craft: string; href: string; image: ImageContent };
export type WorkContent = SectionHead & {
  filtersLabel: string; all: string; allWork: Link; crafts: string[]; items: WorkCard[];
};
export type ServiceRow = { title: string; body: string; image?: ImageContent };
export type ServicesContent = SectionHead & { glyphs: string; items: ServiceRow[] };
export type ToolGroup = { title: string; tools: [string, string][] };
export type ToolsContent = SectionHead & { unit: string; groups: ToolGroup[] };
export type Testimonial = { quote: string; name: string; role: string; link?: Link };
export type TestimonialsContent = SectionHead & { prev: string; next: string; items: Testimonial[] };
export type EnquireBandContent = {
  eyebrow: string; mark: string; head: string; line: string; steps: string[]; cta: Link;
  /** Set large in the ASCII field. */
  art: string;
  glyphs: string;
};

/* Work pages (2026-11-09): every piece, grouped by craft. Unknown facts (year, role, brief) are left out, not invented. */
export type WorkMedia = { kind: "image" | "video"; src: string; poster?: string; label: string; aspect: number };
export type WorkItem = {
  slug: string; title: string; craft: string;
  client?: string; viaMedialuv?: boolean; sub?: string;
  media: WorkMedia[];
  /** Outside links, e.g. edits hosted on Drive. */
  links?: Link[];
};
export type CatalogueContent = {
  index: SectionHead & {
    filtersLabel: string; all: string; viewAll: string; count: string;
    /** Craft name → its one line, in display order. */
    crafts: Record<string, string>;
  };
  detail: { eyebrow: string; client: string; craft: string; next: string; back: string; links: string; viaMedialuv: string; play: string; pause: string };
  items: WorkItem[];
};

export type PageMeta = { title: string; description: string };
export type EnquireField = { label: string; placeholder: string; max: number };
export type EnquirePageContent = {
  head: string; line: string; emailPrompt: string;
  fields: Record<"name" | "email" | "company" | "timeline" | "message", EnquireField>;
  honeypot: string; reply: string; submit: string; sending: string; privacy: string;
  sent: { head: string; line: string };
  /** Shown when the form falls back to the visitor's mail app (no Supabase keys). */
  mailNote: string;
  errors: { required: string; email: string; tooLong: string; rate: string; failed: string };
  mailSubject: string;
};
export type NotFoundContent = { head: string; line: string; home: Link; work: Link };
export type PagesContent = {
  meta: { site: string; home: PageMeta; work: PageMeta; enquire: PageMeta; notFound: PageMeta };
  enquire: EnquirePageContent;
  notFound: NotFoundContent;
};

/* Redesign concepts (redesign-v2, 2026-11-12): copy for the three live Home concepts at /concepts/<slug>. */
export type ConceptItem = { slug: string; name: string; line: string };
export type ConceptCraft = { label: string; word: string };
export type ConceptRecordRow = { name: string; what: string; via: boolean; year: string };
export type ConceptsContent = {
  index: PageMeta & { head: string; line: string; open: string; back: string; items: ConceptItem[] };
  shared: {
    brand: string; name: string; place: string; zone: string; email: string; reply: string;
    nav: Link[]; enquire: Link; seeWork: Link; note: string; viaMedialuv: string;
    crafts: ConceptCraft[]; record: ConceptRecordRow[];
  };
  studio: {
    meta: PageMeta;
    hero: { markLabel: string; guides: string[]; head: string; line: string };
    work: SectionHead & { all: Link };
    case: SectionHead & {
      steps: string[]; sheet: string[][]; open: Link;
      notice: { label: string; brand: string; initials: string; now: string; subject: string };
    };
    crafts: SectionHead;
    desk: SectionHead & { photoAlt: string; toolsHead: string };
    close: SectionHead;
    footer: { colophon: string };
  };
  manifesto: {
    meta: PageMeta;
    /** `glyphs`: what the red word scrambles through and the paper's glyph field is typed from. */
    hero: { lead: string; tail: string; line: string; glyphs: string };
    stack: SectionHead;
    case: SectionHead & { open: Link };
    /** `tbd`: shown where a year is not known yet. */
    record: SectionHead & { columns: string[]; tbd: string };
    close: SectionHead;
    footer: { signoff: string };
  };
  darkroom: {
    meta: PageMeta;
    hero: { sculptureLabel: string; phrase: string; head: string; line: string };
    case: SectionHead & { plates: string[]; pause: string; play: string };
    index: SectionHead & { columns: string[] };
    sheet: SectionHead & { rows: string[][] };
    close: SectionHead;
    footer: { signoff: string };
  };
};
