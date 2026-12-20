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

## Open questions for the owner

1. Testimonials are hidden (`SHOW_TESTIMONIALS` in `src/components/home/Testimonials.tsx`). Add real quotes to show them.
2. "Since 2014" and "150+ projects" in the hero came from the old site. Confirm or remove.
3. Project locations and years were dropped from the gallery because they could not be confirmed. Add them in `src/assets/portfolio/index.ts` if you want them shown.
4. The email is `studio@designbyaarav.com` on a `.in` site. Confirm it receives mail (`src/lib/site.ts`).
5. The logo file reads "CUNSULTANT"; the site now uses only its A/G monogram with the name set in type.
6. Social links: add the real Instagram or other profiles and they can go back in the footer.
