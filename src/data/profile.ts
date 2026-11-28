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
  aboutExplorer: {
    eyebrow: 'ABOUT · THE EXPLORER',
    headlinePrimary: 'ABOUT',
    headlineSecondaryPrefix: 'THE',
    headlineSecondaryAccent: 'EXPLORER.',
    // Editable placeholder intro — customize with your verified personal bio in src/data/profile.ts
    bio: 'A curious builder who enjoys turning ideas into useful, thoughtful, and well-crafted digital experiences.',
    isBioPlaceholder: true,
    // Set to '/assets/resume.pdf' (or external link) when your verified resume is ready
    resumeUrl: null,
    resumeLabel: 'VIEW RESUME',
    contactLabel: 'GET IN TOUCH',
    // Editable reference traits — confirm or customize in src/data/profile.ts
    traits: [
      {
        id: 'curious',
        icon: 'rocket',
        title: 'Curious',
        description: 'Always learning new things',
        isPlaceholder: true,
      },
      {
        id: 'analytical',
        icon: 'layers',
        title: 'Analytical',
        description: 'Solving problems with logic',
        isPlaceholder: true,
      },
      {
        id: 'detail-oriented',
        icon: 'precision',
        title: 'Detail-oriented',
        description: 'Crafting with care and purpose',
        isPlaceholder: true,
      },
    ],
    background: {
      heading: 'MY BACKGROUND',
      // Verified academic identity
      status: 'Informatics Student',
      institution: 'Institut Teknologi Adhi Tama Surabaya (ITATS)',
      // Editable learning focus — customize in src/data/profile.ts
      focusDescription:
        'Currently focusing on software development, with a strong interest in building digital products that are functional, intuitive, and meaningful.',
      isFocusPlaceholder: true,
    },
    interests: {
      heading: 'MY INTERESTS',
      // Centralized editable interest categories
      items: [
        {
          id: 'software-development',
          icon: 'code',
          label: 'Software Development',
          isPlaceholder: true,
        },
        {
          id: 'ui-ux-design',
          icon: 'hexagon',
          label: 'UI/UX Design',
          isPlaceholder: true,
        },
        {
          id: 'product-building',
          icon: 'cube',
          label: 'Product Building',
          isPlaceholder: true,
        },
        {
          id: 'technology-innovation',
          icon: 'pulse',
          label: 'Technology & Innovation',
          isPlaceholder: true,
        },
      ],
    },
  },
  educationSummary: {
    degree: 'Informatics Student',
    institution: 'Institut Teknologi Adhi Tama Surabaya (ITATS)',
    period: '[Academic Period]',
    focusAreas: [
      'Software Development',
      'UI/UX Design',
      'Product Building',
      'Technology & Innovation',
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
