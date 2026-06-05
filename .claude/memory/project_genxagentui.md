---
name: project-genxagentui
description: Context for the Genx Agent UI Astro project — stack, auth API, design system, and page structure
metadata:
  type: project
---

Astro 6 + Tailwind CSS v4 site deployed at genxagentui.com. Vercel-inspired design from DESIGN.md (Inter/JetBrains Mono, #171717 ink primary, mesh gradient hero).

**Auth API:** POST `https://genx-agent-git-557999450234.europe-west1.run.app/token` with `application/x-www-form-urlencoded` body (`username`, `password`). Returns `{ access_token, token_type }`. Token stored in `sessionStorage` as `access_token`.

**Pages:**
- `/` (src/pages/index.astro) — login page; redirects to `/dashboard` if token in session
- `/dashboard` (src/pages/dashboard.astro) — authenticated app; redirects to `/` if no token

**Dashboard tabs:** Agents (search + cards), Profile (JWT-decoded username, token preview, copy button), Settings (API endpoint, appearance, danger zone/sign-out)

**Design tokens:** defined in `src/styles/global.css` as `@theme` block (Tailwind v4 CSS-first config). Shadow helpers: `.shadow-l1` through `.shadow-l5`. Mesh gradient: `.mesh-gradient`.

**Why:** User wanted a production-ready UI scaffold matching Vercel's design language, connected to their Cloud Run backend.

**How to apply:** When adding new pages or components, follow the existing token naming and shadow utility pattern. Always check `sessionStorage.getItem('access_token')` at the top of protected pages.
