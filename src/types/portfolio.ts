export type SectionId =
  | 'home'
  | 'about'
  | 'works'
  | 'skills'
  | 'journey'
  | 'contact';

export interface NavStation {
  id: SectionId;
  index: string;
  label: string;
  path: string;
  subtitle: string;
  shortDesc: string;
  coordinates: string;
}

export interface PhilosophyPrinciple {
  roman: string;
  title: string;
  body: string;
}

export type TraitIconId = 'rocket' | 'layers' | 'precision';

export interface PersonalTrait {
  id: string;
  icon: TraitIconId;
  title: string;
  description: string;
  isPlaceholder?: boolean;
}

export type InterestIconId = 'code' | 'hexagon' | 'cube' | 'pulse';

export interface InterestCardItem {
  id: string;
  icon: InterestIconId;
  label: string;
  isPlaceholder?: boolean;
}

export interface AboutExplorerData {
  eyebrow: string;
  headlinePrimary: string;
  headlineSecondaryPrefix: string;
  headlineSecondaryAccent: string;
  bio: string;
  isBioPlaceholder?: boolean;
  resumeUrl: string | null;
  resumeLabel: string;
  contactLabel: string;
  traits: PersonalTrait[];
  background: {
    heading: string;
    status: string;
    institution: string;
    focusDescription: string;
    isFocusPlaceholder?: boolean;
  };
  interests: {
    heading: string;
    items: InterestCardItem[];
  };
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface ProfileData {
  brandName: string;
  ownerName: string;
  roleLabel: string;
  location: string;
  availabilityStatus: string;
  currentFocus: string;
  heroHeadline: [string, string, string];
  heroStatement: string;
  aboutLead: string;
  aboutParagraphs: string[];
  aboutExplorer: AboutExplorerData;
  educationSummary: {
    degree: string;
    institution: string;
    period: string;
    focusAreas: string[];
  };
  technicalInterests: string[];
  personalInterests: string[];
  philosophy: PhilosophyPrinciple[];
  portrait: {
    imageUrl: string | null;
    placeholderLabel: string;
    aspectNote: string;
    caption: string;
  };
  contact: {
    closingStatement: string;
    closingSubnote: string;
    email: string;
    isEmailPlaceholder?: boolean;
    socials: SocialLink[];
  };
}

export type ProjectCategory =
  | 'Web Application'
  | 'Productivity & Interface';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  status: string;
  isPlaceholder: boolean;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  description: string;
  architectureNotes: string[];
  stack: string[];
  image: string | null;
  imageAlt: string;
  aspect: 'wide' | 'portrait' | 'landscape' | 'cinema';
  liveUrl: string | null;
  sourceUrl: string | null;
}

export type SkillCategoryId =
  | 'programming-languages'
  | 'web-development'
  | 'database'
  | 'design-editing'
  | 'ai-creative-workflow'
  | 'tools-collaboration'
  | 'technology-systems';

export type ConstellationAccent = 'gold' | 'blue' | 'violet';

export interface ConstellationCoords {
  /** Horizontal position percentage (0..100) inside the constellation observatory canvas */
  x: number;
  /** Vertical position percentage (0..100) inside the constellation observatory canvas */
  y: number;
}

export interface SkillEntry {
  id: string;
  name: string;
  /** Optional concise sky-map label when viewing all 7 constellations simultaneously */
  shortLabel?: string;
  /** Factual Indonesian description without unverified proficiency or achievement claims */
  description: string;
  /** Optional factual context note provided by the owner */
  usageNote?: string;
  /** Coordinates on the full multi-constellation sky map */
  skyPos: ConstellationCoords;
  /** Coordinates when focused on this single category constellation */
  focusPos: ConstellationCoords;
  /** Visual star point weight (aesthetic celestial hierarchy, not proficiency level) */
  starSize?: 'sm' | 'md' | 'lg';
}

export interface SkillCategory {
  id: SkillCategoryId;
  index: string;
  title: string;
  shortTitle: string;
  statement: string;
  accent: ConstellationAccent;
  /** Hub coordinates for compact mobile overview map */
  hubPos: ConstellationCoords;
  /** Index pairs connecting stars into a constellation pattern */
  connections: Array<[number, number]>;
  items: SkillEntry[];
}

export type TimelineKind =
  | 'Perjalanan Akademik'
  | 'Proses Belajar'
  | 'Eksplorasi'
  | 'Sedang Berlangsung'
  | 'Rencana Berikutnya';

export type JourneyPhaseStatus = 'recorded' | 'ongoing' | 'upcoming';

export interface TimelineEntry {
  id: string;
  number: string;
  /** Verified year or honest learning-stage marker (never fabricated dates) */
  period: string;
  kind: TimelineKind;
  /** Visual distinction between verified history, ongoing learning, and future aspiration */
  phase: JourneyPhaseStatus;
  accent: ConstellationAccent;
  title: string;
  shortTitle: string;
  organization: string;
  location?: string;
  isPlaceholder?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}
