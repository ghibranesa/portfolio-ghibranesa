[→ Explore Live Site](https://portfolio-ghibranesa.vercel.app) • [Features](#-ls-features) • [Tech Stack](#-cat-tech-stacktxt) • [Quick Start](#-npm-install--npm-run-dev) • [Customization](#-cat-docscustomizationmd)

## `$ whoami`

Personal portfolio of **Ghibran Esa Anugrah** — a Network Engineer specializing in enterprise networking, **FortiGate NGFW**, **SD-WAN**, and **hybrid cloud connectivity**.

> Built on [**MotionFolio**](https://github.com/zickrian/Portfolio-dev) by [Firdaus Zickrian](https://github.com/zickrian) · Licensed under MIT.

## `$ ls features/`

| Module | Description | 
| ----- | ----- | 
| **`animations/`** | Smooth GSAP entrance, scroll triggers, and micro-interactions | 
| **`smooth-scroll/`** | Buttery smooth scrolling via Lenis integrated with GSAP ScrollTrigger | 
| **`ai-terminal/`** | Interactive in-browser terminal assistant powered by Groq AI | 
| **`case-studies/`** | Curated project gallery complete with dedicated detail routes and modals | 
| **`responsive/`** | Adaptive layout tailored seamlessly for Mobile, Tablet, and Desktop | 
| **`a11y/`** | Built with accessibility in mind — respects `prefers-reduced-motion` everywhere | 

## `$ cat tech-stack.txt`

## `$ npm install && npm run dev`

### 1. Local Setup

Ensure you have **Node.js 22+** and **npm 10+** installed on your machine.

```
# Clone the repository
git clone https://github.com/ghibranesa/portfolio-ghibranesa.git
cd portfolio-ghibranesa

# Install dependencies & start development server
npm install
npm run dev

```

> Local server will run at `http://localhost:5173`.

### 2. Available Scripts

| Command | Action | 
| ----- | ----- | 
| `npm run dev` | Start the local Vite development server | 
| `npm run build` | Compile production bundle into `build/` | 
| `npm run preview` | Locally preview the production build | 
| `npm run check` | Run production build + audit dependencies | 
| `npm run format` | Format codebase using Prettier | 

## `$ cat .env.example`

Create a `.env` file in the root directory for the AI Terminal feature:

```
# Server-side only — NEVER use VITE_ prefix for this key
GROQ_API_KEY=your_groq_api_key_here

```

> **Security Note:** All AI terminal requests are routed through `/api/chat` (serverless proxy), ensuring your API key **never ships to the browser**. Standard local terminal commands work out of the box without any API key.

## `$ cat docs/customization.md`

All portfolio content is centralized inside `src/data/` — no need to touch layout or component files to update your info.

```
src/data/
├── portfolioData.js       # Profile, work experience, tech stack, & achievements
├── projectMeta.js         # Gallery card thumbnails & metadata
├── projectDetailsData.js  # Full case studies (used by `cat <slug>` & detail pages)
└── sectionRegistry.js     # Navigable sections (linked to navbar & AI chat)

```

1. Add card metadata to `src/data/projectMeta.js`

2. Add detailed case study content with a matching `slug` in `src/data/projectDetailsData.js`

3. *(Optional)* Build a custom detail component inside `src/projectDetails/`

4. Register the custom component in `src/projectDetails/projectRegistry.js`


1. Register the section in `src/data/sectionRegistry.js`

2. Assign a matching `elementId` to your rendered component

3. Both the chat widget and intent router will automatically detect and navigate to it

## `$ deploy`

The production build outputs to the `build/` directory and can be deployed to any static host supporting serverless functions:

> **Deployment Checklist:**
>
> * Configure an **SPA fallback** rule so all routes resolve to `index.html`.
>
> * Set `ALLOWED_ORIGIN=https://your-domain.com` in your hosting provider's environment variables.

## `$ cat SECURITY.md && CONTRIBUTING.md`

* **Security:** API keys are strictly isolated server-side. Refer to [`SECURITY.md`](SECURITY.md) for full hardening notes and vulnerability reporting guidelines.

* **Contributing:** Pull requests are welcome! Check [`CONTRIBUTING.md`](CONTRIBUTING.md) for branch naming conventions, coding style, and PR guidelines.

  * *Good first issues:* New theme presets, reusable GSAP animation patterns, `prefers-reduced-motion` enhancements, or documentation updates.

### `$ cat LICENSE`

**MIT License**

Original template © 2026 [Firdaus Zickrian](https://github.com/zickrian) · Adapted and deployed by [Ghibran Esa Anugrah](https://github.com/ghibranesa)