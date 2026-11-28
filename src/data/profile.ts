import { ProfileData } from '../types/portfolio';

/**
 * PERSONAL PROFILE DATA
 * Replace all bracketed placeholders (e.g. [NAMA LENGKAP]) with verified personal data.
 * No fabricated names, roles, institutions, or achievements are included here.
 */
export const PROFILE_DATA: ProfileData = {
  brandName: 'ORBIT',
  ownerName: '[NAMA LENGKAP]',
  roleLabel: 'INFORMATICS STUDENT',
  location: '[CITY, COUNTRY]',
  availabilityStatus: 'OPEN TO COLLABORATIONS & LEARNING OPPORTUNITIES',
  currentFocus:
    'Informatics coursework, structured web architecture, and thoughtful interactive interfaces',
  heroHeadline: ['NAVIGATING', 'DIGITAL', 'EXPERIENCES.'],
  heroStatement:
    'Exploring software architecture and interactive interfaces with clarity, precision, and deliberate craft.',
  aboutLead:
    'At the intersection of disciplined engineering and restrained visual craft, I study how software can feel calm, intelligible, and enduring.',
  aboutParagraphs: [
    '[Personal Introduction Placeholder] Replace this paragraph in src/data/profile.ts with your own verified background and academic focus.',
    '[Engineering Perspective Placeholder] Document how you approach software engineering, systems thinking, and interface structure without fabricated claims.',
    '[Current Direction Placeholder] Share what you are actively studying and building next.',
  ],
  educationSummary: {
    degree: 'Bachelor of Informatics (Undergraduate)',
    institution: '[University / Institution Name]',
    period: '[Start Year] — Present',
    focusAreas: [
      'Algorithms & Data Structures',
      'Software Engineering',
      'Human-Computer Interaction',
      'Database Systems',
    ],
  },
  technicalInterests: [
    'Interactive Frontend Architecture',
    'Full-Stack Web Systems',
    'Design Systems & UI Craft',
    'Data Modeling & API Design',
    'Software Performance & Accessibility',
  ],
  personalInterests: [
    '[Personal Interest 01 — Edit in src/data/profile.ts]',
    '[Personal Interest 02 — Edit in src/data/profile.ts]',
    '[Personal Interest 03 — Edit in src/data/profile.ts]',
  ],
  philosophy: [
    {
      roman: 'I',
      title: 'Clarity Over Noise',
      body: 'Every visual element and every line of code should justify its presence. Restraint creates room for meaning to register without effort.',
    },
    {
      roman: 'II',
      title: 'Structure Before Ornament',
      body: 'Sound engineering, readable data flows, and semantic hierarchy come first. Aesthetics emerge naturally when the underlying architecture is honest.',
    },
    {
      roman: 'III',
      title: 'Interaction as Craft',
      body: 'Motion and responsiveness should guide orientation rather than demand applause. Good interfaces respect attention and reward curiosity.',
    },
  ],
  portrait: {
    imageUrl: null, // Set to '/assets/your-portrait.jpg' only when a verified personal photograph is ready
    placeholderLabel: 'PERSONAL PORTRAIT — 3:4',
    aspectNote: 'UNASSIGNED · UPDATE portrait.imageUrl IN src/data/profile.ts',
    caption: '[NAMA LENGKAP] · Verified Portrait Slot',
  },
  contact: {
    closingStatement:
      'Quiet rigor in code. Intentionality in form. The transmission channel is open.',
    closingSubnote:
      'Replace the placeholder email and social handles inside src/data/profile.ts with your verified contact channels. The message form validates locally and does not send emails until connected to a backend service.',
    email: 'your.email@domain.com',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/[your-username]',
        href: 'https://github.com/',
        isPlaceholder: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/[your-profile]',
        href: 'https://linkedin.com/',
        isPlaceholder: true,
      },
      {
        id: 'x',
        label: 'X / Notes',
        handle: '@[your-handle]',
        href: 'https://x.com/',
        isPlaceholder: true,
      },
    ],
  },
};
