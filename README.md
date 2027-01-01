# Scientific Research Portfolio

A static, responsive scientific research portfolio built with React and Vite, structured for long-term academic maintainability, GitHub Pages deployment, and content editing via **Pages CMS** — without requiring edits to UI components whenever you add new entries.

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions build & GitHub Pages deployment
├── .pages.yml                  # Pages CMS schema configuration
├── index.html                  # HTML entry point, fonts, SEO metadata
├── package.json                # Dependencies and npm scripts
├── vite.config.ts              # Vite config (base: '/' for USERNAME.github.io)
├── public/
│   ├── favicon.svg             # Geometric Bloch-projection favicon
│   └── uploads/                # Media directory managed by Pages CMS
└── src/
    ├── App.tsx                 # Hash-routed shell (GitHub Pages compatible)
    ├── index.css               # Tailwind CSS v4 tokens & scientific grid utilities
    ├── main.tsx                # React mount entry
    ├── content/                # ALL editable portfolio data lives here
    │   ├── site.json
    │   ├── profile.json
    │   ├── research.json
    │   ├── publications.json
    │   ├── projects.json
    │   ├── experience.json
    │   ├── awards.json
    │   ├── certifications.json
    │   └── notes.json
    ├── data/
    │   └── portfolio.ts        # Central loader for src/content/*.json
    ├── types/
    │   └── portfolio.ts        # TypeScript schema definitions
    ├── utils/
    │   └── url.ts              # Safe external link & base-aware upload URL helpers
    └── components/             # Reusable presentation components & section views
```

> **Note on TypeScript/Vite:** This workspace ships with Vite + TypeScript (`vite.config.ts`, `.tsx` files) so compilation and type-checking work out of the box. Everything compiles to static HTML/CSS/JS inside `dist/` with no backend, no database, and no server-side runtime.

---

## Getting Started Locally

### Prerequisites
- Node.js 20+ (LTS recommended)
- npm

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```
The compiled static site is generated in `dist/`.

### Preview the Production Build
```bash
npm run preview
```

---

## Deploying to GitHub Pages

This project is pre-configured for a GitHub user website at:

```text
https://USERNAME.github.io/
```

1. Create a public GitHub repository named **`USERNAME.github.io`** (replacing `USERNAME` with your GitHub username).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial scientific research portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Every push to `main` runs `.github/workflows/deploy.yml`, builds `dist/`, and publishes automatically to `https://USERNAME.github.io/`.

> Deploying to a project repository (`https://USERNAME.github.io/REPO_NAME/`) instead? Update `base: '/'` in `vite.config.ts` to `base: '/REPO_NAME/'`.

---

## Connecting Pages CMS

The root `.pages.yml` file configures every JSON content file in `src/content/` and maps uploaded images to `public/uploads/`.

1. Push your repository to GitHub.
2. Visit [pagescms.org](https://pagescms.org) and sign in with GitHub.
3. Select your `USERNAME.github.io` repository.
4. Pages CMS automatically detects `.pages.yml` and opens a structured editor for:
   - **Profile & Bio** (`src/content/profile.json`)
   - **Site Settings** (`src/content/site.json`)
   - **Research** (`src/content/research.json`)
   - **Publications** (`src/content/publications.json`)
   - **Projects** (`src/content/projects.json`)
   - **Experience** (`src/content/experience.json`)
   - **Awards & Achievements** (`src/content/awards.json`)
   - **Certifications** (`src/content/certifications.json`)
   - **Notes & Learning** (`src/content/notes.json`)
5. Saving changes in Pages CMS commits directly to GitHub, which triggers `.github/workflows/deploy.yml` to rebuild and redeploy your live site.

---

## Updating Content Manually (JSON)

You can also edit the JSON files inside `src/content/` directly. Every section updates automatically without modifying any React component.

### Adding a Project (`src/content/projects.json`)
Append a new object to the JSON array:
```json
{
  "id": "my-project-slug",
  "title": "Project Title",
  "summary": "Concise one- or two-sentence summary.",
  "problemStatement": "What scientific or engineering problem this addresses.",
  "technicalApproach": "Architecture, methods, or derivation approach.",
  "technologies": ["Python", "NumPy"],
  "results": "Verified outcomes or current progress.",
  "image": "/uploads/my-project-diagram.png",
  "imageAlt": "Descriptive alt text for the project diagram",
  "githubUrl": "https://github.com/USERNAME/REPO",
  "docsUrl": "",
  "status": "In Progress",
  "date": "2026",
  "featured": true,
  "isTemplate": false
}
```

### Adding a Publication (`src/content/publications.json`)
Supported `status` values: `"Published"`, `"Preprint"`, `"Under Review"`, `"Work in Progress"`.

### Adding an Award or Certificate
Append to `src/content/awards.json` or `src/content/certifications.json` following the existing object structure. Set `"isTemplate": false` and turn off `"showTemplateNotice": false` in `src/content/site.json` once you have replaced the starter placeholder records.

---

## Uploading Images

- **Via Pages CMS:** Select any image field (`portraitImage`, project `image`, certificate `image`). Files are saved inside `public/uploads/` and automatically referenced as `/uploads/<filename>`.
- **Manually:** Place `.png`, `.jpg`, `.jpeg`, or `.webp` files in `public/uploads/` and reference them in JSON as `"/uploads/your-file.png"`. Always include descriptive alt text (`imageAlt` / `portraitAlt`).

---

## Integrity Note

All starter entries inside `src/content/` are clearly labeled placeholders. Replace them with your real, verified academic details, projects, publications, awards, and credentials before sharing your site publicly.
