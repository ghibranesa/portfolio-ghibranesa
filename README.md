<div align="center">

  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,100:84cc16&height=220&section=header&text=GHIBRAN%20ESA%20ANUGRAH&fontSize=42&fontColor=ffffff&fontAlignY=38&desc=Network%20Engineer%20%E2%80%A2%20Jakarta%2C%20ID&descAlignY=58&descSize=18&animation=fadeIn" width="100%" alt="Header Banner" />

  <br />

  [![Live Site](https://img.shields.io/badge/LIVE_SITE-PORTFOLIO-84cc16?style=for-the-badge&logo=vercel&logoColor=000000&labelColor=000000)](https://portfolio-ghibranesa.vercel.app)
  [![License](https://img.shields.io/badge/LICENSE-MIT-84cc16?style=for-the-badge&logo=opensourceinitiative&logoColor=84cc16&labelColor=000000)](LICENSE)
  [![React](https://img.shields.io/badge/REACT-19-84cc16?style=for-the-badge&logo=react&logoColor=84cc16&labelColor=000000)](https://react.dev)
  [![Vite](https://img.shields.io/badge/VITE-8-84cc16?style=for-the-badge&logo=vite&logoColor=84cc16&labelColor=000000)](https://vite.dev)

  <br /><br />

  [**Explore Live Site**](https://portfolio-ghibranesa.vercel.app) &nbsp;•&nbsp;
  [**Features**](#-ls-features) &nbsp;•&nbsp;
  [**Tech Stack**](#-cat-tech-stacktxt) &nbsp;•&nbsp;
  [**Quick Start**](#-npm-install--npm-run-dev) &nbsp;•&nbsp;
  [**Customization**](#-cat-docscustomizationmd)

</div>

---

## `$ whoami`

Personal portfolio of **Ghibran Esa Anugrah** — a Network Engineer specializing in enterprise networking, **FortiGate NGFW**, **SD-WAN**, and **hybrid cloud connectivity**.

> Built on [**MotionFolio**](https://github.com/zickrian/Portfolio-dev) by [Firdaus Zickrian](https://github.com/zickrian) &middot; Licensed under MIT.

---

## `$ ls features/`

| Status | Module | Description |
| :---: | :--- | :--- |
| ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) | **`animations/`** | Smooth GSAP entrance, scroll triggers, and micro-interactions |
| ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) | **`smooth-scroll/`** | Buttery smooth scrolling via Lenis integrated with GSAP ScrollTrigger |
| ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) | **`ai-terminal/`** | Interactive in-browser terminal assistant powered by Groq AI |
| ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) | **`case-studies/`** | Curated project gallery complete with dedicated detail routes and modals |
| ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) | **`responsive/`** | Adaptive layout tailored seamlessly for Mobile, Tablet, and Desktop |
| ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) | **`a11y/`** | Built with accessibility in mind — respects `prefers-reduced-motion` everywhere |

---

## `$ cat tech-stack.txt`

<div align="center">

| Layer | Technologies |
| :--- | :--- |
| **Core Framework** | ![React](https://img.shields.io/badge/React_19-000000?style=flat-square&logo=react&logoColor=84cc16) ![Vite](https://img.shields.io/badge/Vite_8-000000?style=flat-square&logo=vite&logoColor=84cc16) ![React Router](https://img.shields.io/badge/React_Router-000000?style=flat-square&logo=reactrouter&logoColor=84cc16) |
| **Styling & UI** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-000000?style=flat-square&logo=tailwindcss&logoColor=84cc16) ![Typography](https://img.shields.io/badge/@tailwindcss/typography-000000?style=flat-square&logo=tailwindcss&logoColor=84cc16) ![Lucide](https://img.shields.io/badge/Lucide_Icons-000000?style=flat-square&logo=lucide&logoColor=84cc16) ![Markdown](https://img.shields.io/badge/react--markdown-000000?style=flat-square&logo=markdown&logoColor=84cc16) |
| **Motion & Scroll** | ![GSAP](https://img.shields.io/badge/GSAP_+_ScrollTrigger-000000?style=flat-square&logo=greensock&logoColor=84cc16) ![Lenis](https://img.shields.io/badge/Lenis_Smooth_Scroll-000000?style=flat-square&logo=javascript&logoColor=84cc16) |
| **AI & Deployment** | ![Groq](https://img.shields.io/badge/Groq_API_(Server_Proxy)-000000?style=flat-square&logo=openai&logoColor=84cc16) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=84cc16) |

</div>

---

## `$ npm install && npm run dev`

### 1. Local Setup

Ensure you have **Node.js 22+** and **npm 10+** installed on your machine.

```bash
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
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Compile production bundle into `build/` |
| `npm run preview` | Locally preview the production build |
| `npm run check` | Run production build + audit dependencies |
| `npm run format` | Format codebase using Prettier |

---

## `$ cat .env.example`

Create a `.env` file in the root directory for the AI Terminal feature:

```env
# Server-side only — NEVER use VITE_ prefix for this key
GROQ_API_KEY=your_groq_api_key_here
```

> **SECURITY NOTE:** All AI terminal requests are routed through `/api/chat` (serverless proxy), ensuring your API key **never ships to the browser**. Standard local terminal commands work out of the box without any API key.

---

## `$ cat docs/customization.md`

All portfolio content is centralized inside `src/data/` — no need to touch layout or component files to update your info.

```text
src/data/
├── portfolioData.js       # Profile, work experience, tech stack, & achievements
├── projectMeta.js         # Gallery card thumbnails & metadata
├── projectDetailsData.js  # Full case studies (used by `cat <slug>` & detail pages)
└── sectionRegistry.js     # Navigable sections (linked to navbar & AI chat)
```

<details>
<summary><b>How to add a new project</b></summary>
<br />

1. Add card metadata to `src/data/projectMeta.js`
2. Add detailed case study content with a matching `slug` in `src/data/projectDetailsData.js`
3. *(Optional)* Build a custom detail component inside `src/projectDetails/`
4. Register the custom component in `src/projectDetails/projectRegistry.js`

</details>

<details>
<summary><b>How to add a new section</b></summary>
<br />

1. Register the section in `src/data/sectionRegistry.js`
2. Assign a matching `elementId` to your rendered component
3. Both the chat widget and intent router will automatically detect and navigate to it

</details>

---

## `$ deploy`

The production build outputs to the `build/` directory and can be deployed to any static host supporting serverless functions:

<div align="center">

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=84cc16)
![Netlify](https://img.shields.io/badge/Netlify-000000?style=for-the-badge&logo=netlify&logoColor=84cc16)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-000000?style=for-the-badge&logo=cloudflarepages&logoColor=84cc16)

</div>

<br />

> **DEPLOYMENT CHECKLIST:**
> - Configure an **SPA fallback** rule so all routes resolve to `index.html`.
> - Set `ALLOWED_ORIGIN=https://your-domain.com` in your hosting provider's environment variables.

---

## `$ cat SECURITY.md && CONTRIBUTING.md`

- **Security:** API keys are strictly isolated server-side. Refer to [`SECURITY.md`](SECURITY.md) for full hardening notes and vulnerability reporting guidelines.
- **Contributing:** Pull requests are welcome! Check [`CONTRIBUTING.md`](CONTRIBUTING.md) for branch naming conventions, coding style, and PR guidelines.
  - *Good first issues:* New theme presets, reusable GSAP animation patterns, `prefers-reduced-motion` enhancements, or documentation updates.

---

<div align="center">

### `$ cat LICENSE`

**MIT License**  
Original template &copy; 2026 [Firdaus Zickrian](https://github.com/zickrian) &middot; Adapted and deployed by [Ghibran Esa Anugrah](https://github.com/ghibranesa)

<br />

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,100:84cc16&height=100&section=footer" width="100%" alt="Footer Banner" />

</div>