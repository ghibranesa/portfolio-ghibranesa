# Security Policy

## Supported Versions

MotionFolio is an early-stage starter project. Security fixes are applied to the
latest `main` branch and the most recent release.

| Version | Supported |
| ------- | --------- |
| 0.1.x   | ✅        |

## API Key Architecture

This project routes all AI requests through a **server-side proxy** at `/api/chat`.
Your `GROQ_API_KEY` is stored as a server-only environment variable (Vercel, Netlify,
etc.) and **never** included in the client bundle.

```text
Browser (frontend)  →  /api/chat (serverless proxy)  →  Groq API
                        (holds GROQ_API_KEY securely)
```

### Rules to follow

- **Never** prefix your Groq key with `VITE_` or `REACT_APP_`. Those prefixes cause
  Vite to inline the value into the production JavaScript bundle, making it publicly
  readable by anyone who opens your site.
- **Never** commit real API keys to the repository. The `.env` file is git-ignored
  by default — keep it that way.
- Rotate any key that may have been exposed in a client bundle or committed to
  version control.

### Hardening the proxy (`api/chat.js`)

The default proxy intentionally stays minimal to remain easy to understand. For
production deployments with meaningful API usage, consider adding:

- **Input validation:** strip or reject unexpected fields (`model`, `max_tokens`,
  `temperature`) before forwarding to Groq, so the frontend's limits cannot be
  bypassed by calling the proxy directly.
- **Input length cap:** reject requests where the combined message content exceeds
  a reasonable token budget (e.g. 4 000 characters).
- **Rate limiting:** limit requests per IP or per session to prevent quota
  exhaustion. Vercel KV, Upstash Redis, or a simple in-memory counter can serve
  this purpose for low-traffic sites.
- **CORS restriction:** validate the `Origin` header and reject requests that do
  not originate from your own domain.
- **Spending cap:** set a monthly spend limit on your Groq account as a last-resort
  safeguard.

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Open a GitHub issue** at
   https://github.com/ghibranesa/portfolio-ghibranesa/issues.  
   For sensitive reports, please avoid including exploit details in the public issue
   and ask for a private contact channel first.
2. **Maintainer contact:** reach Ghibran through the contact details listed on the
   live portfolio site.

Please include:

- A clear description of the issue and its impact.
- Steps to reproduce (proof of concept if possible).
- Affected version or commit.

We will acknowledge your report, investigate, and aim to provide a fix or mitigation
as quickly as is reasonable for a community project. Please allow reasonable time to
address the issue before any public disclosure.

---

*Original template by [Firdaus Zickrian](https://github.com/zickrian) —
[MotionFolio](https://github.com/zickrian/Portfolio-dev), MIT License.*
