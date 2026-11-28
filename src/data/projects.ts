import { ProjectItem } from '../types/portfolio';

/**
 * SELECTED WORKS / DIGITAL EXHIBITION DATA
 * Only verified active projects are listed below.
 * No fabricated metrics, screenshots, features, or external URLs are included.
 * Update descriptions, real screenshots (`image`), `liveUrl`, and `sourceUrl` once available.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'planify',
    number: '01',
    title: 'Planify',
    status: 'Prototype / In Development',
    isPlaceholder: true,
    category: 'Web Application',
    year: 'In Development',
    role: '[Role — Edit in src/data/projects.ts]',
    summary:
      'Prototype currently in active development. Verified scope, architecture notes, and visual captures will be documented here as milestones complete.',
    description:
      'Planify is currently at the prototype and development stage. Rather than presenting speculative features or mock metrics, this exhibition record reserves space for verified implementation details, real interface captures, and repository links once ready.',
    architectureNotes: [
      'Current status: Prototype / In Development.',
      'Add verified problem scope and architectural decisions inside src/data/projects.ts.',
      'Attach authentic interface screenshots and repository/demo URLs once published.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    image: null,
    imageAlt: 'Planify — Prototype editorial frame (authentic visual capture pending)',
    aspect: 'wide',
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'todo-dashboard',
    number: '02',
    title: 'To-Do Dashboard',
    status: 'In Progress',
    isPlaceholder: true,
    category: 'Productivity & Interface',
    year: 'In Progress',
    role: '[Role — Edit in src/data/projects.ts]',
    summary:
      'Task management dashboard interface currently in progress. Real screenshots, stack specifics, and links will be added as development advances.',
    description:
      'To-Do Dashboard is an ongoing build focused on task organization and structured interface clarity. Details below remain intentionally minimal until features, testing, and deployment are verified.',
    architectureNotes: [
      'Current status: In Progress.',
      'Document verified state handling, layout structure, and key trade-offs in src/data/projects.ts.',
      'Provide liveUrl and sourceUrl once deployed to activate external links.',
    ],
    stack: ['React', 'TypeScript', 'CSS Architecture'],
    image: null,
    imageAlt: 'To-Do Dashboard — In Progress editorial frame (authentic visual capture pending)',
    aspect: 'landscape',
    liveUrl: null,
    sourceUrl: null,
  },
];
