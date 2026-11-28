import { SkillCategory } from '../types/portfolio';

/**
 * TECHNICAL CONSTELLATION — SKILLS DATA
 * Grouped honestly into Comfortable With, Currently Learning, and Exploring
 * without unverified percentages. Edit freely in src/data/skills.ts.
 */
export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    statement:
      'Foundational languages applied across coursework, web applications, and structured scripting.',
    items: [
      {
        name: 'TypeScript',
        context: 'Typed component architecture & UI engineering',
        focus: 'Comfortable With',
      },
      {
        name: 'JavaScript (ES2023+)',
        context: 'Interactive web runtime & asynchronous workflows',
        focus: 'Comfortable With',
      },
      {
        name: 'Python',
        context: 'Algorithms, automation & general scripting',
        focus: 'Currently Learning',
      },
      {
        name: 'Java / C++',
        context: 'Object-oriented programming & data structures coursework',
        focus: 'Currently Learning',
      },
      {
        name: 'SQL',
        context: 'Relational querying & schema fundamentals',
        focus: 'Currently Learning',
      },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend & Interface',
    statement:
      'Translating editorial layout grids, semantic markup, and responsive motion into accessible web interfaces.',
    items: [
      {
        name: 'React',
        context: 'Component composition, hooks & state management',
        focus: 'Comfortable With',
      },
      {
        name: 'HTML5 & Semantic Web',
        context: 'Accessible document structure & keyboard navigation',
        focus: 'Comfortable With',
      },
      {
        name: 'CSS3 & Tailwind CSS',
        context: 'Design tokens, fluid grids & responsive systems',
        focus: 'Comfortable With',
      },
      {
        name: 'Framer Motion',
        context: 'Spring transitions & pointer-driven micro-interactions',
        focus: 'Currently Learning',
      },
      {
        name: 'Vite',
        context: 'Fast module bundling & modern frontend tooling',
        focus: 'Comfortable With',
      },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & Data',
    statement:
      'Understanding API boundaries, relational modeling, and dependable data structures.',
    items: [
      {
        name: 'Node.js',
        context: 'Server-side JavaScript runtime & tooling',
        focus: 'Currently Learning',
      },
      {
        name: 'RESTful API Design',
        context: 'Resource modeling & client-server integration',
        focus: 'Currently Learning',
      },
      {
        name: 'PostgreSQL / MySQL',
        context: 'Relational modeling & academic database systems',
        focus: 'Currently Learning',
      },
      {
        name: 'Authentication Fundamentals',
        context: 'Session patterns & access control concepts',
        focus: 'Exploring',
      },
      {
        name: 'NoSQL Concepts',
        context: 'Document storage models & architectural trade-offs',
        focus: 'Exploring',
      },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Instruments & Workflow',
    statement:
      'Everyday tools for version control, interface design, inspection, and reproducible builds.',
    items: [
      {
        name: 'Git & GitHub',
        context: 'Version history, branching & repository workflows',
        focus: 'Comfortable With',
      },
      {
        name: 'VS Code & CLI',
        context: 'Development environment & terminal ergonomics',
        focus: 'Comfortable With',
      },
      {
        name: 'Figma',
        context: 'Layout exploration & visual hierarchy studies',
        focus: 'Currently Learning',
      },
      {
        name: 'Browser DevTools',
        context: 'Layout inspection, contrast & accessibility checks',
        focus: 'Comfortable With',
      },
      {
        name: 'Docker Fundamentals',
        context: 'Containerized local development environments',
        focus: 'Exploring',
      },
    ],
  },
];
