# Personal Portfolio

Four-page personal portfolio web application built with Vite, semantic HTML, modular CSS, and modular JavaScript, supporting Kazakh (`ҚАЗ`), Russian (`РУС`), and English (`ENG`) as well as light and dark themes.

## Pages
- `index.html` — Overview (introduction, engineering summary, personal motto, navigation cards, and contact section)
- `engineering.html` — Engineering (backend experience at Alatau City Bank and One Technologies, filterable projects, and technical skills)
- `academics.html` — Academics (KBTU Information Systems studies, coursework, and future plans)
- `beyond-code.html` — Beyond Code (reading shelf modal, gallery modal, music/cinema mood picker, crafts, and walks/family)

## Project Structure
- `index.html`, `engineering.html`, `academics.html`, `beyond-code.html` — HTML entrypoints
- `src/css/` (`tokens.css`, `layout.css`, `animations.css`) — design tokens, layout rules, and animations
- `src/js/` (`main.js`, `i18n.js`, `translations.js`, `theme.js`, `ui.js`, `features.js`) — localization, theme state, UI controls, and page features
- `public/images/` — static assets copied into `dist/` during build
- `AGENTS.md` — instructions and acceptance criteria for AI-assisted development

## Commands
```bash
npm install
npm run dev
npm run build
npm run preview