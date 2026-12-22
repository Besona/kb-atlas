export type Accent = 'blue' | 'red' | 'emerald' | 'purple' | 'amber' | 'muted';

export type RichTextPart =
  | string
  | { strong: string }
  | { code: string }
  | { term: string }
  | { blue: string }
  | { red: string }
  | { emerald: string };

export interface GlossaryEntry {
  term: string;
  en: string;
  oneLiner: string;
  metaphor: string;
  examples: string[];
  courseRef: string;
}

export interface CodeBlockSpec {
  caption?: string;
  language?: string;
  code: string;
  output?: string;
}

export interface PortalLink {
  label: string;
  targetId: string;
  note: string;
}

export interface ItemsCard {
  label: string;
  title: string;
  accent?: Accent;
  bullets: RichTextPart[][];
  warning?: RichTextPart[];
  code?: CodeBlockSpec;
}

export interface ContrastColumn {
  tag: string;
  title: string;
  accent: 'blue' | 'red' | 'emerald';
  subtitle: string;
  points: RichTextPart[][];
  code?: CodeBlockSpec;
}

export interface TableCell {
  text?: string;
  rich?: RichTextPart[];
  code?: boolean;
  bold?: boolean;
  accent?: Accent;
}

export interface SummaryTable {
  heading: string;
  headers: string[];
  rows: {
    highlight?: boolean;
    cells: TableCell[];
  }[];
}

export interface QuizQuestion {
  id: string;
  num: string;
  role: string;
  prompt: RichTextPart[];
  subItems?: string[];
  answer: RichTextPart[][];
}

export type SectionVisualKey =
  | 'binding_vs_mutation'
  | 'copy_stepper'
  | 'autograd_version'
  | 'gc_cycle'
  | 'cow_stepper';

export type SectionBlock =
  | {
      type: 'items';
      lead: RichTextPart[];
      visual?: SectionVisualKey;
      items: ItemsCard[];
      callout?: { kind: 'info' | 'warning'; text: RichTextPart[] };
    }
  | {
      type: 'contrast';
      lead: RichTextPart[];
      columns: [ContrastColumn, ContrastColumn];
      rule: RichTextPart[];
      visual?: SectionVisualKey;
      code?: CodeBlockSpec;
    }
  | {
      type: 'summary';
      tables: SummaryTable[];
      rulesHeading: string;
      keyRules: RichTextPart[][];
    }
  | {
      type: 'quiz';
      lead: RichTextPart[];
      questions: QuizQuestion[];
    };

export interface LessonSection {
  id: string;
  num: string;
  title: string;
  why: string;
  block: SectionBlock;
}

export interface LessonHandout {
  id: string; // e.g. 'Py-01'
  title: string;
  tier: 'core' | 'ext';
  status: '未学' | '半熟' | '掌握';
  tags: string[];
  intro: RichTextPart[];
  disasters: RichTextPart[][];
  agenda: string[];
  axiom: {
    title: string;
    body: RichTextPart[];
    flowSteps: { step: string; label: string }[];
  };
  sections: LessonSection[];
  portals: PortalLink[];
  nextPreview: string;
}

export interface CardEntry {
  id: string;
  domain: 'CS' | 'AI';
  moduleId: string;
  num: number;
  title: string;
  tier: 'core' | 'ext';
  ready?: boolean;
  status?: '未学' | '半熟' | '掌握';
}

export interface TaxonomyGroup {
  id: string;
  title: string;
  subtitle?: string;
  cardIds: string[];
}

export interface TaxonomyModule {
  id: string;
  title: string;
  enTitle: string;
  countLabel: string;
  accent: Accent;
  ready?: boolean;
  groups: TaxonomyGroup[];
}

export interface TaxonomyDomain {
  id: 'CS' | 'AI';
  title: string;
  enTitle: string;
  subtitle: string;
  reserved?: boolean;
  modules: TaxonomyModule[];
}

export interface RouteStage {
  id: string;
  title: string;
  weeks: string;
  goal: string;
  cardIds: string[];
}

export interface TaxonomyCoord {
  domainId: 'CS' | 'AI';
  domainTitle: string;
  moduleId: string;
  moduleTitle: string;
  groupTitle: string;
}
