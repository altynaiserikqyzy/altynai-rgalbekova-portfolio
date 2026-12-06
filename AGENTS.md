---

### `AGENTS.md` 

```markdown
# AGENTS.md

## Scope
This repository contains the source code for a four-page trilingual (`KK`, `RU`, `EN`) personal portfolio website (`index.html`, `engineering.html`, `academics.html`, `beyond-code.html`) built with Vite and deployed to InfinityFree.

## Commands
- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Build production bundle: `npm run build`
- Preview production build: `npm run preview`

## Conventions & Architecture
- Keep styling, translation dictionaries, and client behavior separated across `src/css/*`, `src/js/translations.js`, and modular ES scripts (`main.js`, `i18n.js`, `theme.js`, `ui.js`, `features.js`).
- Use semantic HTML landmarks, accessible labels, and keyboard navigation (`Escape`, arrow keys, focus management in modals), respecting `prefers-reduced-motion`.
- Keep terminology and UTF-8 characters accurate and consistent across Kazakh (`ҚАЗ`), Russian (`РУС`), and English (`ENG`), updating document language attributes and page metadata on switch.
- Store static images in `public/images/...` so Vite copies them cleanly into `dist/`.
- Never add secrets, credentials, private personal data (phone numbers, home addresses, IDs, grades/GPA), or unverified claims.

## Acceptance Criteria
- All four HTML pages build cleanly into `dist/` via `npm run build` with no broken links or missing assets.
- Language switching (`KK`, `RU`, `EN`) and theme switching (`Light`, `Dark`) work across pages and persist via `localStorage`.
- Layout adapts cleanly to desktop and mobile viewports without horizontal overflow.
- All requirements, design choices, tests, and AI-assisted edits remain accurate and verifiable.