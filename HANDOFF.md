# Handoff: amaykataria.com, from design prototypes to a real site

You are building the new amaykataria.com, the art website of Amay Kataria, a Chicago-based new-media artist. The design is finished as interactive prototypes. Your job is to rebuild it as a production site with a reusable design system, without changing the design.

Read this whole file before writing any code. Then propose a plan for Milestone 1 and wait for my OK.

---

## 1. What is in this package

| Path | What it is | How to use it |
|---|---|---|
| `reference/Site-10-Handoff.dc.html` | The whole site as one prototype: intro → cover → About, Works, Log, Shop → footer, with split transitions | **The source of truth for behaviour, timing and styling.** |
| `reference/Work-10a-Work-Page.dc.html` | A single work page (Saṃsāra), with the recommended next work | Source of truth for the work page |
| `reference/Log-9b-Cover-to-Log.dc.html` | Log page; entries open in a **modal** | Source of truth for the Log modal |
| `reference/Shop-9c-Cover-to-Shop.dc.html` | Shop page; products open in a **modal** | Source of truth for the Shop modal |
| `reference/Footer-8a-Gold-Line.dc.html` | The footer on its own | Footer details |
| `reference/Design-System-v2.dc.html` | The design system: layers, tokens, type, glass, **holographic card**, motion, components, token names | Spec for `design-system/` |
| `design-system/tokens.css` | Core tokens + the Art theme (light/dark), extracted from the above | Starting point; keep it in sync with the spec |
| `assets/embedded/` | Images that were inlined in the prototypes (intro sculpture texture and maps, footer gold figure) | Use as real files |
| `assets/IMAGES.md` | Every other image, by id, with what it shows | I will drop the originals into `assets/images/` |

### How to read the prototype files
They are written for a design-canvas runtime, not a browser framework. **Do not copy them as code.** Read them for exact values.
- Markup lives inside `<x-dc>`. `{{name}}` is a value from `renderVals()` in the `<script type="text/x-dc">` block at the bottom.
- `<sc-if value="{{x}}">` is a conditional and `<sc-for list="{{xs}}" as="x">` is a loop.
- All CSS is in the `<helmet><style>` block. Later rules override earlier ones; several features were added in layers (search for comments like `/* ===== split transition` or `/* ===== modal`).
- Image URLs like `/_blob/<id>` refer to `assets/IMAGES.md`.
- Constants with content (`WORKS`, `EXHIBITIONS`, `CV0`, `LOG`, `SHOP`, `WORK_PAGES`) are at the top of the script. Move them into Markdown/JSON content files.

---

## 2. Stack and repo

- **Repo:** one repo for now, `amaykataria.com`, with two top-level folders:
  - `design-system/`: tokens, themes, components, Storybook. Must not import anything from `site/`, so it can be lifted into its own package later (it will be shared with amaykataria.dev and The Second Shift Studio).
  - `site/`: the website, which imports from `design-system/`.
- **Framework:** Astro (static output) with TypeScript. Use React islands only where a component needs state (intro, nav, holographic cards, modals, transitions, filters). If you think another choice is clearly better, say why before starting.
- **Styling:** CSS custom properties for all tokens; component CSS lives with its component. No Tailwind unless I agree.
- **Storybook** in `design-system/`, with two toolbar switches: **Site** (Art | Industry | Studio; only Art is defined, the others fall back to Art for now) and **Mode** (Light | Dark).
- **Hosting:** GitHub Pages, deployed by a GitHub Actions workflow on push to `main`. Custom domain `amaykataria.com`.
- Keep a `DECISIONS.md` at the root: one dated line per real decision and why.

---

## 3. Design system

### Layers (keep these separate)
1. **Core tokens** (shared by every site): spacing, radii, durations, easing curves, type roles, glass recipe, focus ring, contrast rules.
2. **Site theme** (one file per site, light + dark): colours, which font fills each role, glass strength, and **motion settings**.
3. **Components**: read only semantic tokens, never raw values.

### Motion lives in the theme
Each theme exports a motion config that components read, for example:
```ts
motion: {
  speed: { fast: '.25s', medium: '.6s', slow: '1.2s', page: '2.75s' },
  ease:  { settle: 'cubic-bezier(.22,1,.36,1)', line: 'cubic-bezier(.37,0,.63,1)', cut: 'cubic-bezier(.65,0,.35,1)' },
  page:  'split',      // page change: 'split' | 'fade' | 'none'
  modal: 'rise',       // panel open:  'rise' | 'scale' | 'slide-right'
  link:  'gold-line',  // link hover:  'gold-line' | 'underline'
  card:  { tilt: 25, ease: 0.035, wiggle: 6, depth: 15 },
}
```
Respect `prefers-reduced-motion` everywhere: no tilt, wiggle, blur-ins or split; use a plain fade or nothing.

### Components to build (each with stories)
Pill · Link with gold bead line · Segmented switch (glass) · Button (primary, sold-out) · Field (email + Subscribe) · Tag · Close button · List row (CV, exhibition history, log) · **Holographic card** · Modal · Footer · Nav (rail + bar) · Page transition (split) · Stamp (the AK seal).

**Holographic card**: copy the spec in Design-System-v2, section 06, exactly:
- Plaque is 380 × 486 (work) or 380 × 572 (portrait), scaled to its grid column.
- Layers from back to front: 3 frosted depth slabs (15px deep, shown only while tilted), glass face, art (inset 18px, 344 × 344), text, holo glow + iridescent sheen following the cursor, gold outline with two beads that draws from the top centre on hover.
- Tilt up to 25°, eased with lerp 0.035 per frame. Idle wiggle up to 6° on a per-card rhythm that fades out on hover. The shadow follows the tilt.
- **One** `requestAnimationFrame` loop drives every card on the page. The reference implementation is `htick` / `hmove` / `hleave` in the prototype script.
- Props: `interactive`, `shape`, `status` (sold), `meta` (two lines or title + price), `size`, `onOpen`.

---

## 4. Pages and behaviour

All timings are in `reference/Site-10-Handoff.dc.html`; match them.

**Intro** (first visit only; remember with localStorage, and give it a "Replay intro" control):
- Particle-flow canvas with the sculpture (`assets/embedded/intro-sculpture-texture.webp`, maps in `intro-sculpture-maps.png`: normals | mask | luminance, each 480 × 137) and a neon gold outline. Port `startFlow()` from the prototype.
- The quote blurs in word by word (1.2s start, +0.16s per word). Quote: "The cycle of creation and consumption has no exit, only moments of noticing." Then the name "Amay Kataria" drops in letter by letter. Then the **stamp (AK seal) presses in**: that is when the intro is complete.
- A gold bead drops on a plumb line onto **Skip** (before completion) or **Enter** (after).
- On Enter or Skip: a gold line draws across the middle, the two halves part (2.2s), the cover video settles in, and the stamp rolls to the **centre of the left edge**. The side nav starts **collapsed**; clicking the stamp opens it.

**Cover:** full-screen showreel. Glass nav rail on the left (stamp, links, controls, name pill), collapsed by default.

**Page changes: the split.** Every move between cover and pages, and page to page:
1. The view dissolves to the surface colour (0.65s).
2. A gold line with two bead halves draws from the centre outwards.
3. Swap content at about 1.3s.
4. The two halves slide apart (1.3s). The total is about 2.75s.

On pages, the nav sits as a horizontal glass bar at the top.

**Works:** grid of holographic cards with a Works | Exhibitions switch. Clicking a work opens its work page with the split.

**Work page** (`Work-10a`):
1. Back link
2. Hero with a "Watch …" pill
3. Title, lead line and spec list
4. About the work
5. Gallery
6. Credits and links
7. **Exhibition history at the bottom**
8. **Recommended next work** (one holographic card plus a line on why)
9. Footer

**About:**
- A still portrait card with the About | Statement switch.
- Pills for "Read the longer bio →" and "Press kit ↓" sit under the bio; "Read the full statement →" sits under the statement.
- The CV has tabs and a scrollable list window, with "Full CV (PDF) ↓" under the tabs.

**Log:** filter switch (All, Letters, Notes, Press, News). Rows open a **modal**, not a new page:
- gold line across the top, blurred backdrop
- Esc or a click outside closes it, and focus returns to the row
- newer/older links and a newsletter box inside the modal
- each entry also has its own URL (`/log/YYYY-MM-DD`), so links from emails land on it

**Shop:** editions on holographic cards (title, price, edition line; sold-out state). A product opens a **modal** with images, specs and a **Buy** button that goes to its **Stripe Payment Link** in a new tab. Sold-out items stay visible with a disabled "Sold out".

**Footer** (all pages):
- The gold line opens when it scrolls into view, and a slow glimmer passes over the dot field.
- Columns: name, description and social icons (Instagram, Vimeo, GitHub, LinkedIn) | Email + Newsletter | Quick links (Cover, Works, Shop, About, Contact) | Commercial studio (The Second Shift Studio) + Industry (amaykataria.dev).
- Bottom row: "Amay Kataria ©2026" on the **left**, "Made with ♥ by The Second Shift Studio" on the **right**.
- On pages, the floating name pill lands in the footer's left slot.

**Contact:** not designed yet. Make a simple placeholder page in the same style and flag it.

---

## 5. Content and integrations

- **Content as Markdown** (Astro content collections) with typed frontmatter:
  - `works/` (title, year, medium, hero, spec list, about, gallery, credits, links, exhibition history, next)
  - `exhibitions/`
  - `log/` (type: letter | note | press | news, date, title, excerpt, images, also-on links, external URL for press, sent date for letters)
  - `shop/` (title, kind, price, edition size, remaining, sold, images, specs, `stripeLink`, related work)
  - `cv.json`
- Seed them from the prototype constants. **Keep every placeholder in [brackets]. Never invent works, press, exhibitions, prices or dates.**
- **Newsletter:** the Subscribe fields post to **Kit** (ConvertKit). Use Kit's form endpoint; ask me for the form id.
- **Kit → Log sync** (Milestone 4): a GitHub Action on a schedule (and run by hand) that reads sent Kit broadcasts through the API (key in repository Secrets), writes them as `log/` Markdown at `/log/YYYY-MM-DD`, downloads their images into the repo, and commits. Add a monthly heartbeat so GitHub does not pause the schedule.
- **Stripe:** no checkout code. Each product's `stripeLink` is a Payment Link that I create in Stripe.

---

## 6. Quality bar

- Accessible: real buttons and links, visible focus (2px gold ring), modals trap focus and close on Esc, alt text from content, contrast 4.5:1 for text.
- Responsive down to 375px wide: the nav bar collapses, grids drop to 2 then 1 column, modals become full-height sheets.
- Fast: lazy-load images, keep the intro canvas off the main thread where possible, pause card and canvas loops when off-screen or in a hidden tab.
- Layout polish happens here, in code; I will review spacing page by page.

---

## 7. Milestones (stop after each for my review)

1. **Foundations:** repo, Astro, Storybook, tokens + Art theme, motion config, and the Pill, Link, Switch, Button, Field, Tag and List row components with stories. Deploy Storybook to a preview URL.
2. **Signature components:** holographic card, modal, nav (rail + bar), split transition, stamp, footer, all in Storybook.
3. **Pages:** intro, cover, Works and the work page, About, Log (with the modal), Shop (with the modal), Contact placeholder. Content from Markdown. Deploy a preview.
4. **Integrations:** the Kit form, the Kit → Log sync Action, Stripe links, the custom domain, `DECISIONS.md` up to date.

Before each milestone, list what you will build and any question that changes the result. Ask rather than guess.
