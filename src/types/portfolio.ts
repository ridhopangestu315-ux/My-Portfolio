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

export type SkillFocusLevel = 'Comfortable With' | 'Currently Learning' | 'Exploring';

export interface SkillEntry {
  name: string;
  context: string;
  focus: SkillFocusLevel;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  statement: string;
  items: SkillEntry[];
}

export type TimelineKind = 'Education' | 'Organization' | 'Academic Activity' | 'Experience';

export interface TimelineEntry {
  id: string;
  number: string;
  period: string;
  kind: TimelineKind;
  title: string;
  organization: string;
  location: string;
  isPlaceholder: boolean;
  summary: string;
  highlights: string[];
}
