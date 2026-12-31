# Bonifasius Raditya Pandu Hendrianto — Portfolio

Personal portfolio built with **React 19 + TypeScript + Vite**. It uses a monochrome design (dark `#161616` / light `#fafafa`) with a golden-yellow accent and a Dark/Light toggle, and dark is the default.

## Sections

| Link            | Section      | Content source                                   |
| --------------- | ------------ | ------------------------------------------------ |
| `#/`            | Hero + About | `src/data/profile.ts`                            |
| `#/experience`  | Experience   | `src/data/experience.ts` (Tree of Life timeline) |
| `#/achievements`| Achievements | `src/data/achievements.ts`                       |
| `#/skills`      | Skills       | `src/data/skills.ts`                             |
| `#/projects`    | Projects     | `src/data/projects.ts`                           |
| `#/paper`       | Paper        | `src/data/papers.ts` (shows "Coming Soon" while empty) |
| `#/journal`     | Journal      | `src/data/journal.ts`                            |
| `#/contact`     | Contact      | `src/data/profile.ts` (`contactLinks`)           |

Everything lives on **one long page** (`src/pages/HomePage.tsx`, sections in `src/sections/`). Each nav link is a hash route (`src/lib/router.ts`) that scrolls to its section, and the navbar highlights the section in view (scroll-spy in `src/lib/sections.ts`). Only journal posts (`#/journal/<slug>`) open as separate pages. Hash routing means the site works on any static host (GitHub Pages, Netlify, Vercel…) without rewrite rules.

## Scripts

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
npm run lint     # ESLint
```

## Editing content

All content lives in `src/data/*.ts`, so you don't need to touch any components:

- **Experience**: add an object to `experiences`. Dates use `YYYY-MM`. The tree sorts entries newest-first and inserts the year markers automatically. Use `kind: "organization"` to get a hollow node.
- **Paper**: add an object to `papers` (there's a commented example in the file). The "Coming Soon" state disappears automatically once the list has items.
- **Journal**: add a `JournalEntry` to `journalEntries` with a unique `slug`. Content is an array of blocks: `p`, `h2`, `list`, `code`, `quote`. Each post gets its own page at `#/journal/<slug>`. You can delete the sample entry `hello-journal`.
- **CV download**: replace `public/CV_BonifasiusRadityaPanduHendrianto.pdf`. If the filename changes, update `cvUrl` in `src/data/profile.ts`.
- **Profile photo**: `src/assets/profile.webp`. It's rendered in grayscale via CSS.

### Icons

Icons use a Material Symbols **subset** loaded in `index.html` (`icon_names=…`). When you use a new icon name, add it to that list. The list must stay in alphabetical order.

## Contact form

Copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT`. For example, use a [Formspree](https://formspree.io) form URL. The form will then POST JSON to that endpoint. If the variable is not set, submitting the form opens the visitor's email app with the message pre-filled (`mailto:`).

## Theme

Theme tokens (colors, fonts, spacing) are CSS variables in `src/styles/base.css` under `[data-theme="dark"]` and `[data-theme="light"]`. An inline script in `index.html` applies the saved theme (`localStorage.theme`) before first paint to avoid a flash. Each section has its own stylesheet next to it in `src/sections/`. The gold accent is defined by the `--accent*` tokens (`--accent` for lines/icons/large text, `--accent-text` for small text, `--accent-fill` for filled buttons).
