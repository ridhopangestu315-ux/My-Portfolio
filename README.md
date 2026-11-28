# ORBIT — Solar Navigation Portfolio

An interactive personal portfolio built around **Solar Navigation**, featuring rotatable radial orbital navigation, deep-space editorial craft, and dual Dark/Light observatory themes.

## Tech Stack

- **React 19** + **TypeScript 5.9** (strict mode)
- **Vite 7** — development server & production bundler
- **Tailwind CSS v4** — utility-first styling with CSS custom properties
- **Framer Motion** — editorial transitions and subtle ambient motion
- **React Router v7** — client-side routing (`BrowserRouter` + GitHub Pages SPA fallback)
- **Lucide React** — consistent vector iconography

---

## Local Development

### 1. Install Dependencies

```bash
npm install
```

(For reproducible CI/clean installs, use `npm ci`.)

### 2. Run Development Server

```bash
npm run dev
```

Local development always runs with base path `/`.

### 3. Run Linter

```bash
npm run lint
```

### 4. Run Production Build & Local Preview

```bash
npm run build
npm run preview
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite development server (`base: '/'`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run build` | Type-check (`tsc -b`) and build optimized production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Personalizing Content

All personal and portfolio content is centralized in `src/data/`:

| File | Contents |
|------|----------|
| `src/data/profile.ts` | Name, role, bio, About traits/background/interests, portrait path, resume link, contact |
| `src/data/projects.ts` | Selected works entries, screenshots, and links |
| `src/data/skills.ts` | Technical skills and focus levels |
| `src/data/experience.ts` | Education and learning timeline |
| `src/data/navigation.ts` | Orbital station routes (`01`–`06`) |

---

## Deploying to GitHub Pages (Free via GitHub Actions)

ORBIT is pre-configured for automated static deployment to **GitHub Pages** using [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

### How Base Path & Routing Work Automatically

- **Dynamic Vite `base` path (`vite.config.ts`)**:
  - Local development (`npm run dev`): always `/`.
  - GitHub Actions project repository (`https://<username>.github.io/<repo-name>/`): automatically derived from `GITHUB_REPOSITORY` as `/<repo-name>/`.
  - User/organization root repository (`<username>.github.io`) or custom domain (`public/CNAME` or `VITE_BASE_PATH=/`): automatically uses `/`.
- **SPA Fallback (`404.html` + `BrowserRouter`)**:
  - During `npm run build`, Vite generates a base-aware `dist/404.html` that preserves path, query parameters, and hash fragments and redirects back to `index.html`, where an inline script restores the clean URL before React Router mounts. Direct links and page refreshes on `/about`, `/works`, `/skills`, `/journey`, and `/contact` work without 404 errors.
- **No Secrets Required**:
  - The workflow uses GitHub's official Pages actions with least-privilege permissions (`contents: read`, `pages: write`, `id-token: write`) and requires no Personal Access Token or API keys.

### Step-by-Step GitHub Pages Setup

#### 1. Create a GitHub Repository

1. Open [GitHub](https://github.com/new) and create a new repository (for example `My-Portfolio`, or `<username>.github.io` for a root user site).
2. Do not initialize with conflicting files if you already have a local Git repository.

#### 2. Push Your Project to the `main` Branch

If your remote is not set yet:

```bash
git remote add origin https://github.com/<username>/<repo-name>.git
```

Commit and push your changes to `main`:

```bash
git branch -M main
git add .
git commit -m "Configure GitHub Pages deployment"
git push -u origin main
```

#### 3. Enable GitHub Pages via GitHub Actions

In your GitHub repository:

1. Open **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Save if prompted.

> **Important:** GitHub Pages is not active until you select **GitHub Actions** as the Source in **Settings → Pages**.

#### 4. Automatic & Manual Deployments

- **Automatic deployment:** Every `git push` to the `main` branch automatically runs `npm ci`, `npm run lint`, `npm run build`, and deploys `dist/` to GitHub Pages.
- **Manual deployment:** Open the **Actions** tab → select **Deploy ORBIT to GitHub Pages** → click **Run workflow**.

#### 5. Check Deployment Status

1. Go to your repository's **Actions** tab.
2. Open the latest **Deploy ORBIT to GitHub Pages** workflow run.
3. Verify both **Lint & Build** and **Deploy to GitHub Pages** show a green checkmark.
4. Once deployed, the live URL appears under the **Deploy to GitHub Pages** job (e.g. `https://<username>.github.io/<repo-name>/`).

---

## Using a Custom Domain (Optional)

If you later connect a custom domain (e.g. `example.com`):

1. Configure your DNS records with your domain registrar pointing to GitHub Pages.
2. In GitHub: **Settings → Pages → Custom domain**, enter your domain and enable **Enforce HTTPS**.
3. Add a `public/CNAME` file containing only your domain name (e.g. `example.com`) **or** set the repository variable **Settings → Secrets and variables → Actions → Variables → `VITE_BASE_PATH`** to `/`.
4. Push to `main` (or trigger a manual workflow run) so Vite rebuilds with `base: '/'`.

---

## Alternative Deployment (Vercel)

[`vercel.json`](./vercel.json) is preserved with SPA rewrite rules (`/* → /index.html`) for compatibility with Vercel deployments using root base path `/`.
