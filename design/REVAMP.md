# Site revamp, December 2026

## Direction

- **Product.** A Noida studio that designs and builds homes, workplaces and hospitality interiors for clients across Delhi NCR.
- **Character.** Composed, tactile, unhurried.
- **World.** Plaster, stone, brass and timber in warm afternoon light; the architect's floor plan.
- **Moments.** The studio's own photographs, set large; one line drawing of a room in the process band.
- **Signature.** Every image is captioned under the frame like a drawing sheet, never over the photo.

Palette: warm paper ramp (`--paper`, `--ink`, `--ink-2`, `--ink-3`), a night ramp for the one dark band and the footer, and one bronze accent from the brand. Type: Cormorant Garamond for headings, Instrument Sans for everything else. Tokens live in `src/index.css` and `tailwind.config.ts`.

## What changed for customers

- A WhatsApp and Call bar on every phone screen; the phone number and a consultation button in the desktop header.
- Navigation is Work, Services, About, Contact. Every page ends in a way to get in touch.
- The enquiry form asks for a name and the kind of project; everything else is optional and picked with a tap. It opens WhatsApp with the message written, or an email.
- "Enquire about homes" and similar links pick the project type in the form for you; a project in the gallery has "Enquire about a space like this".
- Gallery: 14 distinct projects (the old one repeated photos), filters, and a full-screen viewer with arrow keys.
- FAQ on Services and Contact.
- Removed: dead social icons, a newsletter form that saved nothing, Privacy and Terms links to pages that do not exist, placeholder "process" images marked PLACEHOLDER, scroll-jacking, looping pulse animations.

## Tools used

- **unslop**: audit and the nine passes; direction above.
- **hallmark**: the Floor rules and `sloplint` (0 FAIL on the revamped files). The games keep their own style and still have a few findings.
- **21st**: looked for interior studio and gallery references; the gallery viewer follows the structure of "Gallery Grid with Lightbox" (https://21st.dev/@moumensoliman/components/gallery-grid-block-shadcnui); `check` run on the header and contact bar.
- **Astryx**: its contact-form pattern (pill choices instead of dropdowns, one submit) shaped the enquiry form. The library itself is not installed.
- **hairline-create**: `design/hairline/fitout.js`, a room whose furniture sets down where it belongs. Rebuild the site copy with `node design/hairline/build-embed.mjs fitout`.

## Answered by the owner (December 2026)

1. The four testimonials on the old site are real; they are back on the home page, word for word.
2. "Since 2014" and "150+ projects" are accurate.
3. Project locations and years are back in the gallery, and Hospitality is a filter again.
4. The email is `info@designbyaarav.in` (also in the page schema).
5. The logo typo is fixed in `public/images/brand/logo-full.png` (the original upload is untouched). The site header still uses the A/G monogram with the name set in type.
6. Instagram and Facebook links are in the footer and the page schema.

## Motion pass (December 2026)

Asked for: an animated entry, interior elements moving in the background, a first screen that stands out.

- **Entry** (`src/components/motion/Intro.tsx`): a room is drawn in fine lines, the finished room appears in its arched doorway, and the visitor walks through the arch into the home page. About 3 seconds, once per visit, home page only. Any click, key, wheel or touch fast-forwards it; "Skip intro" sits top right. Never plays with reduced motion.
- **Hero** (`src/components/home/Hero.tsx`, `HeroBackdrop.tsx`): the room photo sits in an arch that rises open; the headline rises word by word; a drafting-board drawing behind it (pendants that sway, a plan door that opens and closes, a lounge chair, a dimension line) draws itself and drifts with the pointer. A bronze seal turns as you scroll. Loops pause when the hero is off screen.
- **Through the page**: section titles rise word by word, photos are uncovered from the bottom, a two-line word band slides with the scroll, project pictures show a "View" disc under the mouse, Lenis smooth scroll is back on desktop (paused under dialogs and menus).
- All of it is set with `data-reveal` attributes (`src/hooks/use-scroll-reveals.ts`); reduced-motion visitors get the finished page with nothing moving.

## Reel-inspired pass (December 2026)

Ayush shared reels from design.techie (scroll-driven product sites built with Claude and AI video). Techniques taken, not the look:

- **Scroll-driven camera journey** (`src/components/home/Journey.tsx`): the screen holds while you scroll, the camera pushes into each room and the next one opens through an arched doorway; scrolling up walks back out. Five rooms from the studio's own renders. Reduced motion gets a plain list.
- **Giant word behind the subject**: "Design by Aarav" set huge and faint across the bottom of the hero, sliding as you scroll.
- The reels use AI-generated video for true camera flights. With a video tool connected (for example Higgsfield or Runway), the journey's still photos could be swapped for scroll-scrubbed footage of a real walk-through.
