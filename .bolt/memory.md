# Project memory

## Product intent & audience

- Static trilingual (KZ/RU/EN) personal academic portfolio for Altynai Rgalbekova — Java backend developer, KBTU Information Systems student (2024–2028, Almaty, Kazakhstan).
- Built for hand-upload to InfinityFree (`htdocs`); no build step, pure static: `index.html`, `css/styles.css`, `js/translations.js`, `js/i18n.js`, `js/contact.js`.
- Audience: recruiters, engineers, academic contacts.

## Brand personality & voice

- Professional, precise, achievement-focused; content is first-person biographical (experience, projects, education, hobbies, plans).
- Contact/privacy tone is transparent: explicit privacy statement that no personal data is collected, stored, or shared.

## Visual design & UX direction

- Restrained, high-contrast minimalist light theme inspired by mihaileric.com and karpathy.ai.
- "AR" monogram badge; clean cards for experience and projects; skill badges; JetBrains Mono accents.
- Subtle fade-in on scroll; keyboard focus states for accessibility.
- Sticky header with KZ | RU | EN language switcher, visible on mobile outside the burger menu.
- Contact section: GitHub, GitLab, email cards; one-click "Copy Email"; name + message form that validates in the visitor's current language and opens the email app pre-filled — no server, matching the privacy statement.

## Decisions, constraints & rationale

- All content lives verbatim in `js/translations.js` across three languages, including full Kazakh characters (Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І).
- Language switching rewrites all page text instantly, updates `<title>` and `lang`, remembers choice between visits (persistence), and preserves scroll position.
- Old Vite scaffold and its dependencies were removed — site is fully static.
- Content facts (experience at Alatau City Bank, One Technologies; four projects; education; links to gitlab.com/altynaiserikqyzy-group and github.com/altynaiserikqyzy) are fixed user-provided data; do not alter.

## Open questions & assumptions

- No visual preview was possible in the build environment; layout (especially mobile menu and language switcher placement) awaits user confirmation.
- Assumed email sending via `mailto:` is acceptable per the privacy statement.