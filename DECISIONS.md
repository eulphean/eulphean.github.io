# Decisions

- 2026-11-22 — The art site is Astro (static) and the shared components are React in `@amay/design-system`. The site is mostly static, and Storybook and the site need one implementation of each component.
- 2026-11-22 — `design-system/` and `site/` are npm workspaces in this repo. `Website/` and `3.0/` stay as the content sources. Industry content moves to its own repo later and will depend on this design system.
- 2026-11-22 — Nothing is published to GitHub Pages during development. `works.amaykataria.com` stays the built site on `master`. The art site and the industry site publish when both are ready.
- 2026-11-22 — Storybook’s Industry and Studio switches use the Art theme until those themes exist.
- 2026-11-22 — The gold bead uses core tokens `--gold`, `--gold-hi`, and `--gold-deep`, taken from the prototype, so components do not hardcode those colours.
- 2026-11-22 — Fonts are self-hosted with fontsource: Cormorant Garamond, Instrument Sans, and DM Mono.
- 2026-11-22 — The name pill is the glass capsule: Cormorant for the name, Reenie Beanie in the accent colour for the copyright.
- 2026-11-22 — The stamp takes the accent colour: burnt saffron in light mode, gold in dark mode.
- 2026-11-22 — The holographic card ships as the prototype’s `b c f l3 holo` work card. Portrait cards add `still pt`. Prototype `.theme-dark` maps to `.mode-dark`.
- 2026-11-22 — Page controls (Cover, theme, CHI log) and the log peek are their own patterns. Subscribe is the primary button, so its hover stays with Buy and Join: accent fill, surface text.
