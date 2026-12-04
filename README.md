<div align="center">

```
╔══════════════════════════════════════════════════════╗
║          GHIBRAN ESA ANUGRAH — PORTFOLIO             ║
║          Network Engineer · Jakarta, ID              ║
╚══════════════════════════════════════════════════════╝
```

[![MIT License](https://img.shields.io/badge/LICENSE-MIT-84cc16?style=flat-square&labelColor=000000)](LICENSE)
[![React](https://img.shields.io/badge/REACT-19-84cc16?style=flat-square&labelColor=000000)](https://react.dev)
[![Vite](https://img.shields.io/badge/VITE-8-84cc16?style=flat-square&labelColor=000000)](https://vite.dev)
[![Deployed on Vercel](https://img.shields.io/badge/DEPLOYED-VERCEL-84cc16?style=flat-square&labelColor=000000)](https://portfolio-ghibranesa.vercel.app)

**[→ LIVE SITE](https://portfolio-ghibranesa.vercel.app)**

</div>

---

## `$ whoami`

Personal portfolio of **Ghibran Esa Anugrah** — Network Engineer specializing in enterprise networking, FortiGate NGFW, SD-WAN, and hybrid cloud connectivity.

Built on **[MotionFolio](https://github.com/zickrian/Portfolio-dev)** by [Firdaus Zickrian](https://github.com/zickrian) · MIT License.

---

## `$ ls features/`

```
animations/       GSAP entrance, scroll, and micro-interactions
smooth-scroll/    Lenis integrated with GSAP ScrollTrigger
ai-terminal/      In-browser terminal assistant powered by Groq
case-studies/     Project gallery with detail routes and modals
responsive/       Mobile · Tablet · Desktop
a11y/             prefers-reduced-motion respected everywhere
```

---

## `$ cat tech-stack.txt`

| Layer | Stack |
|---|---|
| **Framework** | React 19 + Vite |
| **Styling** | Tailwind CSS + `@tailwindcss/typography` |
| **Animation** | GSAP + ScrollTrigger + Lenis |
| **Routing** | React Router |
| **AI** | Groq API (server-side proxy) |
| **UI libs** | react-markdown · lucide-react · react-icons |

---

## `$ npm install && npm run dev`

```bash
# Prerequisites: Node.js 22+, npm 10+

git clone https://github.com/ghibranesa/portfolio-ghibranesa.git
cd portfolio-ghibranesa
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available scripts

```bash
npm run dev        # start dev server
npm run build      # production build → build/
npm run preview    # preview production build
npm run check      # build + audit dependencies
npm run format     # format with Prettier
```

---

## `$ cat .env.example`

```env
# Server-side only — never use VITE_ prefix for this key
GROQ_API_KEY=your_groq_api_key_here
```

The AI terminal routes all requests through `/api/chat` (serverless proxy).  
The key **never ships to the browser**. Local terminal commands work without any key.

---

## `$ cat docs/customization.md`

All content lives in `src/data/` — no layout code to touch.

```
portfolioData.js       → profile, experience, tech stack, achievements
projectMeta.js         → gallery card metadata
projectDetailsData.js  → case study details (used by cat <slug> and detail pages)
sectionRegistry.js     → navigable sections (navbar + AI chat)
```

**Add a project:**
1. Add card metadata → `src/data/projectMeta.js`
2. Add detail data with matching `slug` → `src/data/projectDetailsData.js`
3. _(Optional)_ Custom detail component → `src/projectDetails/`
4. Register it → `src/projectDetails/projectRegistry.js`

**Add a section:**
1. Add to `src/data/sectionRegistry.js`
2. Give the rendered component a matching `elementId`
3. Chat widget and intent router pick it up automatically

---

## `$ deploy`

Output folder: `build/`  
Deploy to any static host with serverless function support:

```
Vercel · Netlify · Cloudflare Pages
```

> ⚠️ Configure an SPA fallback so all routes serve `index.html`.  
> Set `ALLOWED_ORIGIN=https://your-domain.com` in your host's env vars.

---

## `$ cat SECURITY.md`

API key is kept server-side. See [`SECURITY.md`](SECURITY.md) for full hardening notes and vulnerability reporting.

---

## `$ cat CONTRIBUTING.md`

PRs welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for branch naming, coding style, and PR guidelines.

Good first contributions:
- New theme preset
- New reusable animation pattern
- Accessibility / `prefers-reduced-motion` improvements
- Docs improvements

---

## `$ cat LICENSE`

MIT License

Original template © 2026 [Firdaus Zickrian](https://github.com/zickrian)  
Adapted and deployed by [Ghibran Esa Anugrah](https://github.com/ghibranesa)
