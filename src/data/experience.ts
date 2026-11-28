import { TimelineEntry } from '../types/portfolio';

/**
 * ORBITAL TIMELINE — LEARNING JOURNEY DATA
 * Transparent editable placeholders only — no fabricated jobs, certificates, or awards.
 * Update src/data/experience.ts with your verified educational and learning milestones.
 */
export const EXPERIENCE_DATA: TimelineEntry[] = [
  {
    id: 'journey-01',
    number: '01',
    period: '[Start Year] — Present',
    kind: 'Education',
    title: 'Bachelor of Informatics (Undergraduate)',
    organization: '[University / Institution Name]',
    location: '[City, Country]',
    isPlaceholder: true,
    summary:
      'Undergraduate Informatics study building a foundation in computer science, algorithms, software engineering, and interface development.',
    highlights: [
      '[Replace with verified core coursework — e.g. Algorithms, Software Engineering, Database Systems]',
      '[Replace with verified academic track or personal learning focus]',
    ],
  },
  {
    id: 'journey-02',
    number: '02',
    period: '[Year] — Present',
    kind: 'Academic Activity',
    title: 'Independent Web & Interface Studies',
    organization: 'Self-Directed Learning',
    location: '[Location]',
    isPlaceholder: true,
    summary:
      'Ongoing hands-on exploration of React, TypeScript, design systems, and accessible web architecture through personal prototypes such as Planify and To-Do Dashboard.',
    highlights: [
      'Practicing modular frontend engineering, semantic accessibility, and responsive visual craft.',
      '[Add verified learning milestones or remove/replace inside src/data/experience.ts]',
    ],
  },
  {
    id: 'journey-03',
    number: '03',
    period: '[Year] — [Year]',
    kind: 'Organization',
    title: '[Editable Slot — Campus Organization / Community]',
    organization: '[Organization Name — Remove if not applicable]',
    location: '[Campus / Location]',
    isPlaceholder: true,
    summary:
      'Reserved chronological slot for verified campus organizations or technical study communities.',
    highlights: [
      '[Add only verified responsibilities or remove this placeholder entry in src/data/experience.ts]',
    ],
  },
];
