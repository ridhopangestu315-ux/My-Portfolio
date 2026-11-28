# ORBIT — Interactive Personal Portfolio

An experimental interactive personal portfolio featuring radial orbital navigation, dual obsidian/ivory themes, and editorial architecture.

## Tech Stack

- **React 19** + **TypeScript 5.9** (strict mode)
- **Vite 7** — dev server & production bundler
- **Tailwind CSS v4** — utility-first styling with CSS custom properties
- **Framer Motion** — page transitions and animation
- **React Router v7** — client-side routing
- **Lucide React** — icon library

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build locally |

## Personalizing Content

All portfolio content is stored in `src/data/`:

| File | Contents |
|------|----------|
| `profile.ts` | Name, role, bio, education, philosophy, contact |
| `projects.ts` | Project entries, images, links |
| `skills.ts` | Technical skills and focus levels |
| `experience.ts` | Education and experience timeline |
| `navigation.ts` | Section routing (read-only) |

Set your real portrait image URL in `profile.ts → portrait.imageUrl`.

## Deployment

The project includes a [`vercel.json`](./vercel.json) with SPA rewrite rules (`/* → /index.html`), ready for direct Vercel deployment.
