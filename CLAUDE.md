# Portfolio

Personal site for Tanuj Karthikeyan. Next.js 16 (App Router) / React 19 / Tailwind v4 / TypeScript, deployed on Vercel.

## Layout

A single page: `src/app/page.tsx` (banner image from `public/banner.png`, then text and a links row). No other routes. Keep it simple.

Projects is first in the links row. Hovering or clicking "Projects" slides the page to the right half and opens the panel in the left half; "Reading" slides the page to the left half and opens its panel in the right half (`src/components/SidePanels.tsx`). Moving the cursor off the panel, Close, or Esc slides it back to the middle. Projects: rows from `src/data/projectList.ts`, rendered by `src/components/ProjectList.tsx` (one line per project, dropdown for details; images in `public/projects/`). Reading: books read, want-to-read books (both as static cover images in `public/books/`, no hover or motion) and articles (a list) from `src/data/reading.ts`, laid out by `src/components/ReadingPanel.tsx`.

Company and school names in the intro are plain light-underlined links (no hover previews). The email is written out as "[at]/[dot]" on purpose, so it is underlined text, not a mailto link.

## Conventions

- Light theme only; dark mode is deliberately disabled in `globals.css`.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
