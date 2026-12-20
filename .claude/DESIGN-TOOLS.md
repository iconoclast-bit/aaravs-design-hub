# Design tools for the site revamp

Project-level Claude Code setup. Everything here loads automatically when you open
Claude Code in this repo (skills) or after you approve the project MCP servers once.

## Skills (vendored in `.claude/skills/`, reviewed and pinned)

| Skill | Source (commit) | Use it like | Notes |
| --- | --- | --- | --- |
| `unslop` | github.com/heydamir/unslop (7b01aa9), CC BY 4.0, by Damir Sokolovsky | `/unslop the home page hero` | Audits AI-looking UI, proposes a direction, then fixes pass by pass. Live-site snapshot and "story video" need Playwright (+ ffmpeg for video). |
| `hallmark` | github.com/nutlope/hallmark (04977e1), MIT | `/hallmark audit src/pages/Index.tsx`, `/hallmark redesign src/pages/Services.tsx` | 50 themes + `sloplint`. Browser checks need `npm i -g puppeteer-core` and Chrome. Optional AI image generation needs `TOGETHER_API_KEY` (paid, off by default). |
| `hairline-create` | github.com/lucasmarkes/hairline (034f4bf), MIT | `/hairline-create a sofa that unfolds` | Draws an interactive isometric line figure as one HTML file. |
| `hairline-adopt` | same | `/hairline-adopt public/logo.svg` | Rebuilds an existing SVG as a Hairline figure. |

The ready-made Hairline figures are an npm library: `npm i @lucasmarkes/hairline`
(or `npx shadcn@latest add https://hairline.lucasmarkes.com/r/hairline.json`). Not added
to `package.json` yet; add it when a figure is actually used on the site.

To update a vendored skill, re-copy its `skills/<name>` folder from the upstream repo.

## MCP servers (`.mcp.json`)

| Server | What it gives | Setup |
| --- | --- | --- |
| `astryx` | Meta's Astryx design-system docs (hosted, read-only, no key) | Approve it when Claude Code asks. |
| `21st` | 21st.dev component catalogue + Magic component generation | Needs `API_KEY_21ST` in your shell env (key from https://21st.dev/settings/api-keys). Free plan: search is free, 2 component fetches/day. |

The Astryx component library itself (`@astryxdesign/core`) is NOT installed: the site uses
shadcn/ui. If the revamp switches to Astryx, run
`npx @astryxdesign/cli init --features agents --agent claude` after installing it, and
switch the MCP to the local server (`npx @astryxdesign/cli mcp`).
