# Design system handoff — mobile pass (Claude Design)

**Audience:** Claude Design  
**Date:** 2026-12-01  
**Site:** amaykataria.com (Art theme)  
**Repo package:** `@amay/design-system` in `design-system/`  
**Consuming site:** `site/` (Astro + React islands)

This document is the **source of truth for the latest desktop components** as implemented today. Use it to design **mobile versions** of every listed component and the site compositions that depend on them. Do **not** invent a new visual language. Match the existing tokens, glass, gold-line motion, and type roles.

Desktop prototypes in `reference/` informed the system, but **this handoff reflects the live code**. Prefer Storybook (`npm run storybook` → http://localhost:6006/) and the paths below over older prototype HTML when they disagree.

---

## 0. Brief for Claude Design

1. Treat this file + `design-system/tokens.css` + each component’s CSS as the current desktop baseline.
2. Produce mobile layouts / specs for **every component in §2** and the **site compositions in §3**.
3. Keep light and dark (`html.theme-art.mode-light` | `mode-dark`).
4. Keep accessibility: real buttons/links, visible gold focus ring, Esc-to-close modals, `prefers-reduced-motion`.
5. Do **not** change production component code in this pass — deliver mobile design only (frames, notes, breakpoints).
6. Suggested breakpoints to design against: **390px** (phone) and **768px** (large phone / small tablet). Desktop remains ~1280–1440.
7. Preserve signature motifs: frosted **glass**, **gold bead line** on links, **split** page transition (white fade → gold line draw → halves part with gold cut edges), Cormorant display / Instrument body / DM Mono labels.

---

## 1. Design system summary

### 1.1 Theme shell

| Concern | Rule |
|---|---|
| Theme class | `html.theme-art` |
| Mode | `mode-light` or `mode-dark` (stored as `amay-theme` in localStorage on the site) |
| Token file | `design-system/tokens.css` |
| Fonts | `design-system/src/fonts.css` (Fontsource) |
| Glass recipe | `design-system/src/glass.css` → class `.glass` with `::before` face |
| Base resets | `design-system/src/base.css` |
| Public exports | `design-system/src/index.ts` |
| Motion config | `design-system/src/themes/art.ts` → `artMotion` |

### 1.2 Color tokens

**Core (all sites)**

| Token | Value | Role |
|---|---|---|
| `--gold-hi` | `#FFE6A8` | Bead highlight |
| `--gold` | `#F2B544` | Lines, beads, stamp stroke (via accent) |
| `--gold-deep` | `#D98A2B` | Bead depth |
| `--color-ink-on-gold` | `#16203A` | Text on gold fills |
| `--focus-ring` | `2px solid var(--gold)` | Focus |

**Art · light (`.theme-art.mode-light`)**

| Token | Value |
|---|---|
| `--color-surface` | `#FAFAF7` |
| `--color-surface-alt` | `#F0EFEA` |
| `--color-fg` | `#16203A` |
| `--color-fg-soft` | `#3A4170` |
| `--color-fg-muted` | `#6A665E` |
| `--color-accent` | `#A0511C` (text accent) |
| `--color-accent-fill` | `#F2B544` |
| `--color-on-accent` | `#16203A` |
| `--color-border` | `rgba(22,32,58,.14)` |
| `--color-chip-bg` | `rgba(255,255,255,.55)` |
| `--glass-tint` | `rgba(250,250,247,.36)` |
| `--glass-face` / `--glass-edge` | `.35` / `.55` |

**Art · dark (`.theme-art.mode-dark`)**

| Token | Value |
|---|---|
| `--color-surface` | `#232B3B` |
| `--color-surface-alt` | `#2D3648` |
| `--color-fg` | `#F1EEE6` |
| `--color-fg-soft` | `#CBC9DE` |
| `--color-fg-muted` | `#9E9CB8` |
| `--color-accent` | `#F2B544` |
| `--color-accent-fill` | `#F2B544` |
| `--color-on-accent` | `#232B3B` |
| `--color-border` | `rgba(241,238,230,.14)` |
| `--color-chip-bg` | `rgba(35,43,59,.35)` |
| `--glass-tint` | `rgba(35,43,59,.58)` |
| `--glass-face` / `--glass-edge` | `.10` / `.35` |

Holographic card also uses `--card-ink`, `--card-muted`, `--card-face`, `--card-rim`, `--card-rim2`, `--card-edge`, `--card-shadow` (defined in the same theme blocks).

### 1.3 Typography

| Role | Token | Family | Typical use |
|---|---|---|---|
| Display | `--font-display` | Cormorant Garamond | Page titles, work titles, about quote, footer brand, name pill |
| Body | `--font-body` | Instrument Sans | Prose, tips, flap label |
| Label | `--font-label` | DM Mono | Nav, kicks, buttons, tags, years |
| Signature accent | (literal) | Reenie Beanie | `©2026` in name pill |

**Desktop type scale (site + components — approximate)**

| Element | Size / tracking |
|---|---|
| Page title `.pg-title` | 64px Cormorant |
| Work title `.wp-t` | 112px Cormorant |
| About body `.ab-p` | ~19–21px |
| Work about `.wp-about-copy p` | 34px Cormorant / 1.3 |
| Kick / eyebrow `.pg-kick` | 11px DM Mono, 0.14em, uppercase, muted |
| Button / nav / pill labels | 11–11.5px DM Mono, ~0.14–0.16em, uppercase |
| List row | 16.5px body; year 12px mono accent |

### 1.4 Spacing scale

From `:root` in `tokens.css`:

| Token | px |
|---|---|
| `--space-1` … `--space-10` | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 |

**Site shell (desktop):** `.page` max-width `1392px`, padding `120px 24px 110px`. Page bar: `top: 20px`, nav `left: 24px`, controls `right: 24px`. Footer margin-top `150px` on page views.

### 1.5 Radius

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 10px | Thumbnails |
| `--radius-ctl` | 14px | Controls inside glass |
| `--radius-media` | 20px | Images |
| `--radius-panel` | 28px | Cards / panels |
| `--radius-pill` | 999px | Chips, fields, buttons |

### 1.6 Motion

| Token / config | Value |
|---|---|
| `--dur-fast` / `--dur-med` / `--dur-slow` / `--dur-page` | `.25s` / `.6s` / `1.2s` / `2.75s` |
| `--ease-settle` | `cubic-bezier(.22, 1, .36, 1)` |
| `--ease-line` | `cubic-bezier(.37, 0, .63, 1)` |
| `--ease-cut` | `cubic-bezier(.65, 0, .35, 1)` |
| Page transition | `split` — fade 0.65s → line draw 0.85s @ 0.45s delay → swap ~1320ms → out/split 1.3s @ 1400ms → end 2750ms |
| Modal | `rise` |
| Link hover | `gold-line` |
| Card | tilt 25°, lerp 0.035, idle wiggle 6°, depth 15px |

Reduced motion: no tilt/wiggle/split draw; fade only.

### 1.7 Glass

`.glass` (`glass.css`): frosted face via `::before`, blur 8px, saturate 1.3, inset rim using `--glass-face` / `--glass-edge` / `--glass-tint`. Used by Nav, Switch, Controls, LogPeek, name Pill.

---

## 2. Component catalog (design-system)

Package root: `design-system/src/components/`.  
Stories: sibling `*.stories.tsx`. Storybook titles live under **Components/** or **Patterns/**.

### 2.1 GoldLine (primitive)

| | |
|---|---|
| **Files** | `GoldLine.tsx`, `gold-line.css` |
| **Structure** | `.gold-line` > children + `.gold-line__bead--l/r` + `.gold-line__line` |
| **Desktop** | On `.lk` hover/focus/current/selected: beads split from center and line scales X to full width over `--dur-slow` / `--ease-line`. |
| **Used by** | Link, Pill (href), Switch, Controls (bar labels), Footer links |

### 2.2 Link

| | |
|---|---|
| **Files** | `Link/Link.tsx` (+ `gold-line.css`) |
| **Export** | `Link` |
| **Classes** | `.lk`, optional `.lk--count`, `.lk__count`, `.is-current` / `.is-selected` |
| **Props** | `href`, `children`, `count?`, `external?` |
| **Desktop** | Text link with gold-line underline behavior. Count variant is mono uppercase muted with superscript. |

### 2.3 Pill

| | |
|---|---|
| **Files** | `Pill/Pill.tsx`, `Pill.css` |
| **Classes** | `.pill`, `.pill.lk` (link), `.pill--name.glass`, `.is-vertical`, `.pill__name`, `.pill__detail` |
| **Props** | `children`, `href?`, `detail?` (© line), `orientation?` |
| **Desktop** | Chip 40× padding 20; mono uppercase. Name pill: Cormorant + Reenie Beanie ©, 190×34 (or vertical 34×190) glass. Link pills wrap GoldLine. |

### 2.4 Button

| | |
|---|---|
| **Files** | `Button/Button.tsx`, `Button.css` |
| **Classes** | `.btn`, `.btn--sold` |
| **Props** | `soldOut?` (+ native button attrs) |
| **Desktop** | Height 50, pill, ink fill → accent on hover. Sold-out: outline muted, disabled, label “Sold out”. |

### 2.5 Field

| | |
|---|---|
| **Files** | `Field/Field.tsx`, `Field.css` |
| **Classes** | `.field`, `.field__input`, `.field__submit` |
| **Desktop** | Email + Subscribe in one pill shell (max-width 380, height 46). Focus-within gold inset. |

### 2.6 Tag

| | |
|---|---|
| **Files** | `Tag/Tag.tsx`, `Tag.css` |
| **Classes** | `.tag` |
| **Desktop** | Small accent uppercase chip for meta labels. |

### 2.7 Switch (segmented)

| | |
|---|---|
| **Files** | `Switch/Switch.tsx`, `Switch.css` |
| **Classes** | `.seg.glass`, `.seg__btn`, `.is-selected`, `.seg__count` |
| **Props** | `options[{value,label,count?}]`, `label`, controlled/uncontrolled value |
| **Desktop** | Glass radiogroup; selected option accent + gold line. Arrow-key roving tabindex. Used on Works / About headers. |

### 2.8 Label

| | |
|---|---|
| **Files** | `Label/Label.tsx`, `Label.css` |
| **Classes** | `.label`, `.label__ch`, `.label--flap`, `.label__flap*` |
| **Variants** | `signature` (letters fall from line), `flap` (character roll, Enter/Skip) |
| **Desktop** | Signature: Cormorant 20px, from-line animation. Flap: Instrument 14px uppercase wide tracking. |

### 2.9 Stamp

| | |
|---|---|
| **Files** | `Stamp/Stamp.tsx`, `Stamp.css`, `paths.ts` |
| **Classes** | `.stamp`, `.is-pressed` |
| **Desktop** | AK seal SVG, 44×44 default, accent stroke. Press animation on rail open. Nav/Footer resize stamp. |

### 2.10 Nav

| | |
|---|---|
| **Files** | `Nav/Nav.tsx`, `Nav.css` |
| **Classes** | `.nav.glass`, `.is-bar`, `.is-closed`, `.nav__stamp`, `.nav__link`, `.nav__tip`, `.nav__icon` |
| **Variants** | **rail** (cover: vertical, stamp toggles open/closed, icon links + tips) · **bar** (pages: horizontal text Links + stamp → Home) |
| **Desktop** | Fixed via site `.page-bar--nav`. Collapsed rail shows stamp only; open expands icon stack. |

### 2.11 Controls

| | |
|---|---|
| **Files** | `Controls/Controls.tsx`, `Controls.css` |
| **Classes** | `.controls.glass`, `.is-bar`, control buttons + tips |
| **Actions** | Cover replay, theme toggle, Chicago clock → Log peek |
| **Desktop** | Rail or bar glass toolbar; pairs with Nav on cover / PageBar. |

### 2.12 LogPeek

| | |
|---|---|
| **Files** | `LogPeek/LogPeek.tsx`, `LogPeek.css` |
| **Classes** | `.log-peek` (+ glass) |
| **Desktop** | Small glass panel under controls with latest log entries + optional join email. Esc closes. |

### 2.13 ListRow

| | |
|---|---|
| **Files** | `ListRow/ListRow.tsx`, `ListRow.css` |
| **Classes** | `.list-row`, `__year`, `__title`, `__detail` |
| **Desktop** | 3-col grid `80px | 1fr | 200px`, hairline bottom. CV, exhibition history, log lists. |

### 2.14 HolographicCard

| | |
|---|---|
| **Files** | `HolographicCard/HolographicCard.tsx`, `HolographicCard.css`, `holo.ts` |
| **Classes** | `.card.b.c.f.l3.holo`, `.still`, `.pt`, `.is-sold`, `.pane`, `.edge`, `.face`, `.art`, `.txt`, `.line` (gold outline) |
| **Shapes** | `work` 380×486 · `portrait` 380×572 (still, no tilt) |
| **Desktop** | Shared rAF tilt/wiggle; gold outline beads on hover; sold badge; `--z` zoom for grid sizing. Work cards + About headshot. |

### 2.15 Modal

| | |
|---|---|
| **Files** | `Modal/Modal.tsx`, `Modal.css` |
| **Classes** | `.md`, `.md-scrim`, `.md-panel`, `.wide`, `.md-gold`, `.md-x`, `.md-hint` |
| **Desktop** | Centered panel (860 / wide 1180), scrim blur, gold hairline animates in, close + Esc + focus trap. Log/Shop detail. |

### 2.16 SplitTransition (page transition)

| | |
|---|---|
| **Files** | `Split/Split.tsx`, `Split.css` · Storybook **Patterns/Split → Play** |
| **Classes** | `.split-stage`, `.tx.on.in|out`, `.tx-h.t/.b`, `.tx-line`, `.tx-c.l/.r` |
| **Desktop sequence** | White halves fade in (0.65s) → gold line + beads draw (0.85s, delay 0.45s) → content swap ~1320ms → halves translate ±51% (1.3s `--ease-cut`) with **gold 1px edges on the cut** → done 2750ms. Both halves use `--color-surface` (same as page). |
| **Site wiring** | Live navigations use the same clock via `site/src/lib/navigate.ts` + `.page-tx` in `site/src/styles/site.css` / `Base.astro` (MPA: in on leave, out on arrive). |

### 2.17 Footer

| | |
|---|---|
| **Files** | `Footer/Footer.tsx`, `Footer.css` |
| **Classes** | `.sf`, `.sf-gold*`, `.sf-foot`, `.sf-top` (4-col), `.sf-col`, `.sf-brand`, `.sf-links`, `.sf-bot`, `.sf-art` |
| **Columns** | Brand + social · Email + newsletter Field · Quick links · Studio + Industry |
| **Desktop** | Gold line draws when `.sf.in` (intersection). Dithered gold figure art on the side. Name Pill + “Made with ♥” chip. |

---

## 3. Site compositions (not in the package, but need mobile)

These live under `site/` and compose the design-system pieces. Design mobile for each.

| Composition | Path | Notes |
|---|---|---|
| Page shell | `site/src/layouts/Base.astro`, `site/src/styles/site.css` | Theme, `.page-tx` overlay, PageBar, Footer |
| PageBar | `site/src/components/PageBar.tsx` | Fixed Nav bar + Controls bar + LogPeek |
| Intro / Cover | `Intro.tsx` + `Intro.css`, `Cover.tsx` | Full-viewport intro → split into showreel; Label flap Enter/Skip |
| Works grid | `WorksView.tsx`, `CardGrid.tsx`, `LinkCard.tsx` | Switch Works/Exhibitions; holographic work cards |
| About | `AboutView.tsx` + `.ab-*` in `site.css` | Portrait card + copy; CV tabs + ListRows |
| Work page | `pages/works/[slug].astro` + `.wp-*` | Hero, watch chip, head, about (large Cormorant), gallery, **Credits & links** (`.wp-cred`, `.wp-links`), exhibition history, next work |
| Log | `LogView.tsx` | In-page entries; Modal for detail |
| Shop | `ShopView.tsx` | Product grid + Modal |
| Contact | `pages/contact.astro` | Placeholder next step |

**Credits & links (work page):** section `.wp-sec` → `.wp-cred` grid (kick | credits paragraph | `.wp-links` Pill actions). Keep that information architecture on mobile; stack rather than invent new content.

---

## 4. Storybook map

| Story area | What to open |
|---|---|
| Foundations / Art theme | Tokens, type, glass |
| Components/* | Button, Field, Pill, Link, Tag, Switch, Label, Stamp, List row, Holographic card |
| Patterns/* | Nav, Footer, Modal, Log peek, **Split → Play** |

Run from repo root: `npm run storybook` (port 6006).

---

## 5. Mobile design checklist (deliverables)

For each item in §2 and §3, provide:

- [ ] Phone frame (≈390) light  
- [ ] Phone frame dark (at least for shell, nav, card, modal, footer, split)  
- [ ] Notes on what collapses, stacks, or becomes a drawer/sheet  
- [ ] Touch targets ≥ 44×44 where interactive  
- [ ] How Nav rail vs bar works on small screens (recommend one clear pattern)  
- [ ] How Split reads on a short viewport (gold cut edges must stay visible; halves same surface color)  
- [ ] How HolographicCard scales (full-bleed column vs zoom) without losing the plaque proportions  
- [ ] Footer: 4-col → stacked order (brand → email → links → studio)

**Out of scope for this design pass:** changing desktop CSS, inventing new works/content, Industry/Studio themes, Stripe/Kit integrations.

---

## 6. File index (quick)

```
design-system/
  tokens.css
  src/fonts.css
  src/glass.css
  src/base.css
  src/index.ts
  src/themes/art.ts
  src/components/
    Button/  Pill/  Link/  Field/  Tag/  Switch/  Label/
    Stamp/  Nav/  Controls/  LogPeek/  ListRow/
    HolographicCard/  Modal/  Split/  Footer/
    GoldLine.tsx  gold-line.css

site/src/
  layouts/Base.astro
  styles/site.css
  lib/navigate.ts          # live split clock
  components/PageBar.tsx Intro.tsx Cover.tsx
             WorksView.tsx AboutView.tsx LogView.tsx ShopView.tsx
             LinkCard.tsx CardGrid.tsx
  pages/…                  # routes composing the above
```

---

*End of handoff. When mobile frames are ready, engineering will implement breakpoints against this catalog without altering the desktop visual language.*
