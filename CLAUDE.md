# Design by Aarav — website

Marketing site for the interior design studio "Design by Aarav" (live at https://designbyaarav.in).
Originally built in Lovable (project `7b6ddd14-ac11-4dd2-b770-d948fbc9d11f`); now maintained in Claude Code.
Lovable still syncs with this repo's `main` branch both ways, so edits made there show up here as commits.

## Stack
- Vite + React 18 + TypeScript, React Router (`src/App.tsx`), Tailwind CSS, shadcn/ui (`src/components/ui/`, generated — avoid hand edits), framer-motion, sonner toasts.
- Static SPA. No backend, no database. The contact and footer forms open WhatsApp (`wa.me`) with a prefilled message.

## Commands
- `npm install` — `package-lock.json` can drift because Lovable uses bun (`bun.lockb`); `npm ci` fails when it does.
- `npm run dev` — dev server on port 8080.
- `npm run build` — outputs `dist/`. Always run before pushing.
- `npm run lint` — 3 errors and 7 warnings are pre-existing shadcn/tailwind boilerplate; don't add new ones.

## Deploy — pushing to `main` goes live
`.github/workflows/deploy.yml` builds and FTP-deploys `dist/` to Hostinger on every push to `main`
(with `dangerous-clean-slate`, so the remote folder is wiped first). Work on a branch and open a PR;
merging is the deploy. FTP credentials live in GitHub repo secrets.

## Layout
- `src/pages/` — routes: Index, About, Services, Gallery, Contact, NotFound. `Forum.tsx` exists but is not routed.
- `src/components/home/` — homepage sections (Hero, About, Services, Gallery, Testimonials, Contact).
- `src/components/games/` — "Play & Discover" mini-games (Design DNA quiz, Room playground, Spot the detail, Investment quest), launched from `GameLauncher.tsx`; progress in `src/hooks/useGameProgress.ts`. Design notes in `.lovable/plan.md`.
- `src/components/Header.tsx`, `Footer.tsx`, `Layout.tsx` — shared chrome.

## Images (important)
Portfolio images are not files in the repo. `src/assets/**/*.asset.json` are pointers to Lovable's asset
store, and the code uses their `url` field, a site-relative path like `/__l5e/assets-v1/<id>/<name>.jpg`.
That path only resolves on hosting that proxies Lovable assets. New images: put real files in
`src/assets/` (import them) or `public/` and reference them directly; don't create new `.asset.json` files.

## Design language
Editorial luxury: Cormorant Garamond serif headings (often italic), Inter body text, charcoal / cream
palette with a bronze accent (`text-bronze`, CSS vars in `src/index.css`), generous whitespace, slow
subtle motion, no loud colours or confetti. Keep new UI consistent with this.

## Contact details used on the site
WhatsApp +91 95997 65044, email studio@designbyaarav.com.

## Keep
- The `gptengineer.js` script tag in `index.html` is required by Lovable's editor; leave it while Lovable is still in use.
