<div align="center">

  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,100:84cc16&height=200&section=header&text=GHIBRAN%20ESA%20ANUGRAH&fontSize=36&fontColor=ffffff&fontAlignY=38&desc=Network%20Engineer%20%C2%B7%20Jakarta,%20ID&descSize=16&descAlignY=58&descColor=84cc16" width="100%" alt="Header Banner" />

  <br />

  <a href="https://portfolio-ghibranesa.vercel.app">
    <img src="https://img.shields.io/badge/LIVE_SITE-PORTFOLIO--GHIBRANESA.VERCEL.APP-84cc16?style=for-the-badge&logo=vercel&logoColor=000000&labelColor=000000" alt="Live Site" />
  </a>

  <br /><br />

  [![MIT License](https://img.shields.io/badge/LICENSE-MIT-84cc16?style=flat-square&labelColor=000000)](LICENSE)
  [![React](https://img.shields.io/badge/REACT-19-84cc16?style=flat-square&logo=react&logoColor=84cc16&labelColor=000000)](https://react.dev)
  [![Vite](https://img.shields.io/badge/VITE-8-84cc16?style=flat-square&logo=vite&logoColor=84cc16&labelColor=000000)](https://vite.dev)
  [![Tailwind CSS](https://img.shields.io/badge/TAILWIND-CSS-84cc16?style=flat-square&logo=tailwindcss&logoColor=84cc16&labelColor=000000)](https://tailwindcss.com)
  [![GSAP](https://img.shields.io/badge/GSAP-SCROLLTRIGGER-84cc16?style=flat-square&logo=greensock&logoColor=84cc16&labelColor=000000)](https://gsap.com)
  [![Deployed on Vercel](https://img.shields.io/badge/DEPLOYED-VERCEL-84cc16?style=flat-square&logo=vercel&logoColor=84cc16&labelColor=000000)](https://portfolio-ghibranesa.vercel.app)

  <br />

  **[→ Explore Live Site](https://portfolio-ghibranesa.vercel.app)** &nbsp;·&nbsp; **[Features](#-ls-features)** &nbsp;·&nbsp; **[Tech Stack](#-cat-tech-stacktxt)** &nbsp;·&nbsp; **[Quick Start](#-npm-install--npm-run-dev)** &nbsp;·&nbsp; **[Customization](#-cat-docscustomizationmd)**

</div>

---

## `$ whoami`

Personal portfolio of **Ghibran Esa Anugrah** — Enterprise LAN & Network Operations Engineer specializing in enterprise networking, **FortiGate NGFW**, **SD-WAN**, and **secure site-to-site connectivity**.

> Built on **[MotionFolio](https://github.com/zickrian/Portfolio-dev)** by [Firdaus Zickrian](https://github.com/zickrian) · Licensed under MIT.

---

## `$ ls features/`

| Directory | Description | Status |
| :--- | :--- | :---: |
| **`animations/`** | GSAP entrance, scroll triggers, and micro-interactions | ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) |
| **`smooth-scroll/`** | Lenis smooth scrolling integrated with GSAP ScrollTrigger | ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) |
| **`ai-terminal/`** | Interactive in-browser terminal assistant powered by Groq | ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) |
| **`case-studies/`** | Project gallery with dedicated detail routes and modals | ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) |
| **`responsive/`** | Fully adaptive layout across Mobile, Tablet, and Desktop | ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) |
| **`a11y/`** | `prefers-reduced-motion` accessibility respected everywhere | ![Active](https://img.shields.io/badge/ACTIVE-84cc16?style=flat-square&labelColor=000000) |

---

## `$ cat tech-stack.txt`

| Layer | Technologies |
| :--- | :--- |
| **Framework** | ![React](https://img.shields.io/badge/React_19-000000?style=flat-square&logo=react&logoColor=84cc16) ![Vite](https://img.shields.io/badge/Vite_8-000000?style=flat-square&logo=vite&logoColor=84cc16) |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-000000?style=flat-square&logo=tailwindcss&logoColor=84cc16) `@tailwindcss/typography` |
| **Animation** | ![GSAP](https://img.shields.io/badge/GSAP_+_ScrollTrigger-000000?style=flat-square&logo=greensock&logoColor=84cc16) `Lenis` |
| **Routing** | ![React Router](https://img.shields.io/badge/React_Router-000000?style=flat-square&logo=reactrouter&logoColor=84cc16) |
| **AI Engine** | `Groq API` (server-side proxy) |
| **UI Libraries** | `react-markdown` · `lucide-react` · `react-icons` |

---

## `$ npm install && npm run dev`

> **Prerequisites:** Node.js `22+` and npm `10+`

```bash
git clone https://github.com/ghibranesa/portfolio-ghibranesa.git
cd portfolio-ghibranesa
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local development server |
| `npm run build` | Build production bundle into `build/` |
| `npm run preview` | Preview production build locally |
| `npm run check` | Run production build + audit dependencies |
| `npm run format` | Format codebase with Prettier |

---

## `$ cat .env.example`

```env
# Server-side only — never use VITE_ prefix for this key
GROQ_API_KEY=your_groq_api_key_here
```

* **Zero Client Exposure:** The AI terminal routes all requests through `/api/chat` (serverless proxy). The API key **never ships to the browser**.
* **Offline Fallback:** Local terminal commands work out of the box without any API key.

---

## `$ cat docs/customization.md`

All portfolio content lives inside `src/data/` — no layout code needs to be touched.

```text
src/data/
├── portfolioData.js       → profile, experience, tech stack, achievements
├── projectMeta.js         → gallery card metadata
├── projectDetailsData.js  → case study details (used by cat <slug> and detail pages)
└── sectionRegistry.js     → navigable sections (navbar + AI chat)
```

<details>
<summary><strong>[ + ] How to Add a Project</strong></summary>
<br />

1. Add card metadata in `src/data/projectMeta.js`
2. Add detail data with a matching `slug` in `src/data/projectDetailsData.js`
3. *(Optional)* Create a custom detail component in `src/projectDetails/`
4. Register the component in `src/projectDetails/projectRegistry.js`

</details>

<details>
<summary><strong>[ + ] How to Add a Section</strong></summary>
<br />

1. Register the section in `src/data/sectionRegistry.js`
2. Give the rendered component a matching `elementId`
3. The chat widget and intent router will pick it up automatically

</details>

---

## `$ deploy`

Output folder: `build/` — deployable to any static host with serverless function support:

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=84cc16)
![Netlify](https://img.shields.io/badge/Netlify-000000?style=for-the-badge&logo=netlify&logoColor=84cc16)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-000000?style=for-the-badge&logo=cloudflarepages&logoColor=84cc16)

> **[!] Deployment Notes:**
> * Configure an **SPA fallback** so all routes serve `index.html`.
> * Set `ALLOWED_ORIGIN=https://your-domain.com` in your host's environment variables.

---

## `$ cat SECURITY.md`

API keys are strictly kept server-side. See [`SECURITY.md`](SECURITY.md) for full hardening notes and vulnerability reporting.

---

## `$ cat CONTRIBUTING.md`

Pull requests are welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for branch naming, coding style, and PR guidelines.

**Good first contributions:**
* New theme preset
* New reusable animation pattern
* Accessibility / `prefers-reduced-motion` improvements
* Documentation improvements

---

## `$ cat LICENSE`

**MIT License**

Original template © 2026 [Firdaus Zickrian](https://github.com/zickrian)  
Adapted and deployed by [Ghibran Esa Anugrah](https://github.com/ghibranesa)

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:84cc16,100:000000&height=100&section=footer" width="100%" alt="Footer Banner" />
</div>